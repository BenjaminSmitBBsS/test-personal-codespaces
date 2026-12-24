// Deployt dlc-4-ag2 (Antigravity-variant) naar Cloudflare Pages-project
// dlc-4-ag2 met custom domain dlc-4-ag2.bbss.pro. Direct Upload, geen
// GitHub-koppeling en geen automatische deploy bij een commit.
// Mee: index.html + content.json + content.en.json + llms.txt.
// Alleen draaien na Bens expliciete go, met DEPLOY_GO=ja in de omgeving:
//   DEPLOY_GO=ja node deploy-pages.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
if (process.env.DEPLOY_GO !== "ja") {
  console.error("Gestopt: deploy alleen na Bens expliciete go. Draai met DEPLOY_GO=ja als die go er is.");
  process.exit(1);
}
const project = "dlc-4-ag2";
const domain = "dlc-4-ag2.bbss.pro";
const zoneName = "bbss.pro";
const message = "dlc-4-ag2: gelijk aan variant 004, EN-switch behouden (noindex)";

const files = [
  { rel: "index.html", contentType: "text/html; charset=utf-8" },
  { rel: "content.json", contentType: "application/json; charset=utf-8" },
  { rel: "content.en.json", contentType: "application/json; charset=utf-8" },
  { rel: "llms.txt", contentType: "text/plain; charset=utf-8" },
];
for (const f of files) {
  const bytes = readFileSync(join(here, f.rel));
  f.hash = createHash("sha256").update(bytes).digest("hex").slice(0, 32);
  f.b64 = gzipSync(bytes, { level: 9 }).toString("base64"); // gzip: voorkomt E2BIG
  f.size = bytes.length;
}
const manifest = Object.fromEntries(files.map((f) => ["/" + f.rel, f.hash]));
console.log(JSON.stringify({ step: "prepared", project, domain, manifest }));

const assets = files.map((f) => ({
  path: "/" + f.rel, hash: f.hash, contentType: f.contentType, b64: f.b64, size: f.size,
}));

function run(code) {
  const input = JSON.stringify({ code });
  console.log(JSON.stringify({ step: "execute-bytes", bytes: input.length }));
  const out = execFileSync("/opt/hatch/bin/cloudflare", ["execute", "--arguments-json", input], {
    encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 1800000,
  });
  const env = JSON.parse(out);
  const text = env?.content?.[0]?.text ?? "";
  if (env.isError || text.startsWith("Error:")) {
    throw new Error("Cloudflare execute mislukt: " + text.slice(0, 800));
  }
  return JSON.parse(text);
}

// Stap 1: project + upload-token + welke assets ontbreken (alleen hashes, klein)
const prep = run(`async () => {
  const project = ${JSON.stringify(project)};
  const hashes = ${JSON.stringify(assets.map(a => a.hash))};
  let created = false;
  try {
    await cloudflare.request({method: "GET", path: "/accounts/" + accountId + "/pages/projects/" + project});
  } catch (e) {
    await cloudflare.request({method: "POST", path: "/accounts/" + accountId + "/pages/projects",
      body: {name: project, production_branch: "main"}});
    created = true;
  }
  const t = await cloudflare.request({method: "GET",
    path: "/accounts/" + accountId + "/pages/projects/" + project + "/upload-token"});
  const cm = await cloudflare.request({method: "POST", path: "/pages/assets/check-missing",
    headers: {Authorization: "Bearer " + t.result.jwt}, body: {hashes}});
  return { created, jwt: t.result.jwt, missing: cm.result || [] };
}`);
const jwt = prep.jwt;

// Stap 2: ontbrekende assets één voor één uploaden (voorkomt E2BIG)
let uploaded = 0;
for (const a of assets) {
  if (!prep.missing.includes(a.hash)) continue;
  run(`async () => {
    const jwt = ${JSON.stringify(jwt)};
    const gz = Uint8Array.from(atob(${JSON.stringify(a.b64)}), c => c.charCodeAt(0));
    const buf = await new Response(new Blob([gz]).stream()
      .pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    let bin = ""; const u8 = new Uint8Array(buf);
    for (let i = 0; i < u8.length; i += 32768)
      bin += String.fromCharCode.apply(null, u8.subarray(i, i + 32768));
    const item = {key: ${JSON.stringify(a.hash)}, value: btoa(bin),
      metadata: {contentType: ${JSON.stringify(a.contentType)}}, base64: true};
    await cloudflare.request({method: "POST", path: "/pages/assets/upload",
      headers: {Authorization: "Bearer " + jwt}, body: [item]});
    return { uploaded: ${JSON.stringify(a.path)} };
  }`);
  uploaded++;
}

// Stap 3: deployment + domein + DNS (alleen manifest, klein)
const code = `async () => {
  const project = ${JSON.stringify(project)};
  const domain = ${JSON.stringify(domain)};
  const zoneName = ${JSON.stringify(zoneName)};
  const manifest = ${JSON.stringify(manifest)};
  const form = new FormData();
  form.append("manifest", JSON.stringify(manifest));
  form.append("branch", "main");
  form.append("commit_message", ${JSON.stringify(message)});
  const dep = await cloudflare.request({method: "POST",
    path: "/accounts/" + accountId + "/pages/projects/" + project + "/deployments", body: form});
  const id = dep.result.id;
  let status = null, url = dep.result.url;
  for (let i = 0; i < 24; i++) {
    const r = await cloudflare.request({method: "GET",
      path: "/accounts/" + accountId + "/pages/projects/" + project + "/deployments/" + id});
    status = r.result && r.result.latest_stage ? r.result.latest_stage.status : null;
    url = r.result.url || url;
    if (status === "success" || status === "failure") break;
    await new Promise(res => setTimeout(res, 10000));
  }
  let domainState = "unknown";
  try {
    const dl = await cloudflare.request({method: "GET",
      path: "/accounts/" + accountId + "/pages/projects/" + project + "/domains"});
    const existing = (dl.result || []).find(d => d.name === domain);
    if (existing) domainState = "existing:" + (existing.status || "?");
    else {
      const added = await cloudflare.request({method: "POST",
        path: "/accounts/" + accountId + "/pages/projects/" + project + "/domains", body: {name: domain}});
      domainState = "added:" + ((added.result && added.result.status) || "?");
    }
  } catch (e) { domainState = "error:" + String(e && e.message || e).slice(0, 300); }
  let dnsState = "unknown";
  try {
    const zones = await cloudflare.request({method: "GET", path: "/zones", query: {name: zoneName}});
    const zone = (zones.result || [])[0];
    if (!zone) dnsState = "zone-not-found";
    else {
      const recs = await cloudflare.request({method: "GET",
        path: "/zones/" + zone.id + "/dns_records", query: {name: domain}});
      const list = recs.result || [];
      if (list.length) {
        dnsState = "existing:" + list.map(r => r.type + "->" + r.content +
          (r.proxied ? " proxied" : " dns-only")).join(",");
      } else {
        const rec = await cloudflare.request({method: "POST", path: "/zones/" + zone.id + "/dns_records",
          body: {type: "CNAME", name: domain, content: project + ".pages.dev", proxied: true, ttl: 1}});
        dnsState = "created:" + rec.result.type + "->" + rec.result.content;
      }
    }
  } catch (e) { dnsState = "error:" + String(e && e.message || e).slice(0, 300); }
  return { status, url, deploymentId: id,
           projectUrl: "https://" + project + ".pages.dev", domain, domainState, dnsState };
}`;
const result = { created: prep.created, uploaded, ...run(code),
  sizes: assets.map(a => a.path + ":" + a.size) };
console.log(JSON.stringify({ step: "deployment", ...result }));
if (result.error || result.status !== "success") {
  throw new Error("Deployment niet gelukt: " + JSON.stringify(result).slice(0, 500));
}
writeFileSync(join(here, "last-deploy.json"),
  JSON.stringify({ project, domain, ...result, manifest, publishedAt: new Date().toISOString() }, null, 2));
console.log(JSON.stringify({ ok: true, projectUrl: result.projectUrl, domain: result.domain, deploymentId: result.deploymentId }));
