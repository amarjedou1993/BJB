// Draws the sample screenshots and PDFs used by prisma/seed.ts (prisma/seed-assets/).
// Run once with `node tools/make-seed-assets.mjs`; the results are committed.
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const OUT = "prisma/seed-assets";
mkdirSync(OUT, { recursive: true });
const NAVY = "#29275F", RED = "#CA2228";
const base = `*{box-sizing:border-box;margin:0}body{font-family:system-ui,'Segoe UI',sans-serif;color:#14132E;background:#F4F4F7}`;
const bar = `<div style="height:44px"></div>`; // the client space draws its own status bar over the screenshot
const map = (extra = "") => `<svg viewBox="0 0 390 844" width="390" height="844" style="position:absolute;inset:0"><rect width="390" height="844" fill="#E7E8EF"/>
<rect x="150" y="200" width="90" height="80" rx="12" fill="#D9DAE6"/><rect x="20" y="500" width="60" height="110" rx="12" fill="#D9DAE6"/><rect x="290" y="530" width="80" height="80" rx="12" fill="#DDE6F0"/>
<path d="M-10 160 L400 125 M-10 420 L400 470 M-10 680 L400 640 M90 -10 L125 860 M280 -10 L250 860" stroke="#fff" stroke-width="24" fill="none"/>
<path d="M-10 300 L400 320" stroke="#F1E7D6" stroke-width="30" fill="none"/>
<path d="M105 720 L100 460 L262 470 L272 170" stroke="${NAVY}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="105" cy="720" r="15" fill="${NAVY}" stroke="#fff" stroke-width="6"/><circle cx="272" cy="170" r="17" fill="${RED}" stroke="#fff" stroke-width="6"/>${extra}</svg>`;
const screens = {
  "driver-map": `<div style="position:relative;width:390px;height:844px;overflow:hidden">${map()}<div style="position:relative">${bar}</div>
    <div style="position:absolute;top:70px;left:18px;background:#fff;border-radius:99px;padding:10px 16px;font-weight:700;font-size:15px;box-shadow:0 6px 20px rgba(0,0,0,.12)">12 stops · 3 left</div>
    <div style="position:absolute;left:14px;right:14px;bottom:24px;background:#fff;border-radius:26px;padding:20px;box-shadow:0 20px 50px rgba(20,19,46,.25)">
      <div style="font-size:14px;color:#5D5C75">Next stop · 4 min</div><div style="font-size:24px;font-weight:800;margin:4px 0">Boutique Ely</div><div style="color:#5D5C75">Tevragh Zeina, street 42</div>
      <div style="display:flex;gap:10px;margin-top:16px"><span style="flex:1;text-align:center;padding:14px;border-radius:99px;background:#EFEFF4;font-weight:700">Call</span><span style="flex:1;text-align:center;padding:14px;border-radius:99px;background:${NAVY};color:#fff;font-weight:700">Arrived</span></div></div></div>`,
  "stop-card": `<div style="width:390px;height:844px;background:#fff">${bar}<div style="padding:22px">
    <div style="color:#5D5C75;font-size:15px">Stop 3 of 12</div><div style="font-size:30px;font-weight:800;margin:6px 0 2px">Boutique Ely</div><div style="color:#5D5C75">Tevragh Zeina, street 42</div>
    ${["2 parcels|6.4 kg · paid", "Call the shop|Number stays private", "Leave at the door|If the shop is closed"].map((r, i) => `<div style="display:flex;gap:14px;align-items:center;margin-top:${i ? 12 : 26}px;padding:16px;border-radius:18px;background:#F4F4F7"><i style="width:44px;height:44px;border-radius:14px;background:${i === 1 ? RED : NAVY}"></i><span><b style="display:block;font-size:17px">${r.split("|")[0]}</b><small style="color:#5D5C75;font-size:14px">${r.split("|")[1]}</small></span></div>`).join("")}
    <div style="margin-top:22px;height:190px;border-radius:22px;border:3px dashed #C4C3D8;display:grid;place-items:center;color:${NAVY};font-weight:700">📷 Take a photo to confirm</div>
    <div style="margin-top:22px;text-align:center;padding:18px;border-radius:99px;background:${NAVY};color:#fff;font-weight:800;font-size:17px">Confirm delivery</div></div></div>`,
  "arabic-orders": `<div style="width:390px;height:844px;background:#F6F6F9" dir="rtl">${bar}<div style="padding:22px;font-family:'Noto Kufi Arabic','Geeza Pro',system-ui">
    <div style="font-size:30px;font-weight:800">طلبات اليوم</div><div style="color:#5D5C75;margin-top:4px">24 طلبًا</div>
    ${[["متجر عالي", "في الطريق", "#E9E9F3", NAVY], ["صيدلية النور", "تم التسليم", "#E4F4EC", "#0D7A50"], ["مخبز السلام", "قيد التحضير", "#FBE9EA", RED], ["مكتبة المنار", "في الطريق", "#E9E9F3", NAVY], ["سوق العاصمة", "تم التسليم", "#E4F4EC", "#0D7A50"]].map(([n, s, bg, c]) => `<div style="display:flex;gap:14px;align-items:center;margin-top:14px;padding:16px;border-radius:18px;background:#fff"><i style="width:46px;height:46px;border-radius:14px;background:#EFEFF4"></i><span style="flex:1"><b style="display:block;font-size:18px">${n}</b><small style="color:#5D5C75">نواكشوط</small></span><em style="font-style:normal;font-weight:700;font-size:13px;padding:6px 12px;border-radius:99px;background:${bg};color:${c}">${s}</em></div>`).join("")}</div></div>`,
  "staging-094": `<div style="position:relative;width:390px;height:844px;overflow:hidden">${map()}<div style="position:relative">${bar}</div>
    <div style="position:absolute;top:70px;left:18px;right:18px;display:flex;justify-content:space-between"><span style="background:${NAVY};color:#fff;border-radius:99px;padding:10px 16px;font-weight:700">v0.9.4 · staging</span><span style="background:#fff;border-radius:99px;padding:10px 16px;font-weight:700">0.9 s</span></div>
    <div style="position:absolute;left:14px;right:14px;bottom:24px;background:#fff;border-radius:26px;padding:20px;box-shadow:0 20px 50px rgba(20,19,46,.25)"><div style="font-size:14px;color:#5D5C75">Next stop stays on screen</div><div style="font-size:22px;font-weight:800;margin-top:4px">Marché Capitale</div></div></div>`,
};
const pins = `<div style="position:relative;width:1400px;height:600px;overflow:hidden;background:#E7E8EF"><svg viewBox="0 0 700 300" width="1400" height="600" style="position:absolute;inset:0" preserveAspectRatio="xMidYMid slice"><rect width="700" height="300" fill="#E9EAF1"/><path d="M-10 70 L710 40 M-10 190 L710 220 M120 -10 L170 310 M420 -10 L380 310 M600 -10 L640 310" stroke="#fff" stroke-width="16" fill="none"/><path d="M-10 128 L710 136" stroke="#F1E7D6" stroke-width="22" fill="none"/><rect x="200" y="62" width="150" height="50" rx="10" fill="#DCDCE8"/><rect x="450" y="150" width="110" height="44" rx="10" fill="#DDE6F0"/><rect x="196" y="160" width="150" height="40" rx="10" fill="#ECE6DA"/></svg></div>`;
const doc = (title, sub, paras) => `<html><head><style>${base}body{background:#fff;padding:56px;font-size:15px;line-height:1.6}h1{font-size:30px;color:${NAVY};margin-bottom:4px}h2{font-size:18px;margin:26px 0 6px;color:${NAVY}}.sub{color:#5D5C75;margin-bottom:24px}.bar{height:6px;width:80px;background:${RED};border-radius:3px;margin:18px 0}</style></head><body><b style="color:${NAVY};font-size:22px;letter-spacing:-.02em">BJB</b><div class="bar"></div><h1>${title}</h1><div class="sub">${sub}</div>${paras}</body></html>`;

const browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
for (const [name, html] of Object.entries(screens)) {
  await page.setContent(`<html><head><style>${base}</style></head><body>${html}</body></html>`);
  await page.screenshot({ path: `${OUT}/${name}.png`, type: "png" });
}
await page.setViewportSize({ width: 1400, height: 600 });
await page.setContent(`<html><head><style>${base}</style></head><body>${pins}</body></html>`);
await page.screenshot({ path: `${OUT}/map-pins.png` });
const pdfs = {
  "kickoff-notes": doc("Kickoff notes", "Fleetline × BJB · sample project", `<h2>The goals we agreed on</h2><ol><li>Deliveries 20% faster, within 3 months of launch.</li><li>Every stop confirmed with a photo.</li><li>Arabic and French from day one.</li></ol><h2>Decisions</h2><p>Drivers use the app in Arabic first. Dispatchers use the web board in French. Payments stay outside the app.</p><h2>Who owns what</h2><p>Moussa leads the product, Aïcha the design, Yahya the build, Salma the plan and the demos.</p>`),
  "brief-v2": doc("Brief v2", "Driver dispatch app · sample brief", `<p>Fleetline runs 40 trucks across Nouakchott. Dispatchers call drivers one by one to find someone free.</p><h2>What we need</h2><p>A driver app with the day's stops, proof of delivery with a photo, and a web board for dispatchers.</p>`),
  "invoice-0043": doc("Invoice INV-0043", "Milestone 3 · Key screens · 135,000 MRU", `<p>Key screens design: 95,000 MRU</p><p>Clickable prototype: 40,000 MRU</p><h2>Total: 135,000 MRU</h2><p>Pay by Bankily, Masrvi, Sedad or bank transfer, then upload the receipt in your client space.</p>`),
  "signed-contract": doc("Contract", "Fleetline Logistics and BJB SUARL · sample", `<p>This sample contract stands in for the signed document.</p>`),
  "price-list": doc("Price list", "Sahel Pharma · sample", `<p>A sample file that belongs to another client. Fleetline must never see it.</p>`),
};
for (const [name, html] of Object.entries(pdfs)) {
  await page.setContent(html);
  await page.pdf({ path: `${OUT}/${name}.pdf`, format: "A4" });
}
await browser.close();
console.log("ok");
