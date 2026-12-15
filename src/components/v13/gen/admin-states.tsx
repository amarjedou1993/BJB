// Generated from AdminStates.dc.html by v13tools/dc2jsx.py. Do not edit by hand.
// @ts-nocheck
/* eslint-disable */
"use client";
import * as React from "react";
import { DCLogic, H, L, LogoMark, idT } from "../runtime";
const C=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const R=(x,y,w,h,r)=>`M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w-2*r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h-2*r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
const IC={
search:C(11,11,8)+'M21 21l-4.3-4.3',
bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',
msg:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
folder:'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z',
file:'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8',
receipt:'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1ZM16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11',
plus:'M5 12h14M12 5v14',down:'M6 9l6 6 6-6',right:'M9 18l6-6-6-6',left:'M15 18l-6-6 6-6',up:'M18 15l-6-6-6 6',
check:'M20 6L9 17l-5-5',checkc:C(12,12,10)+'M9 12l2 2 4-4',
spark:'M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z',
cal:R(3,4,18,18,2)+'M16 2v4M8 2v4M3 10h18',clock:C(12,12,10)+'M12 6v6l4 2',
upload:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12',
download:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'+C(9,7,4)+'M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
grid:R(3,3,7,7,1)+R(14,3,7,7,1)+R(14,14,7,7,1)+R(3,14,7,7,1),
brief:'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'+R(2,6,20,14,2),
globe:C(12,12,10)+'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20',
upr:'M7 7h10v10M7 17L17 7',arrow:'M5 12h14M12 5l7 7-7 7',
filter:'M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4',
more:C(12,12,1)+C(19,12,1)+C(5,12,1),
clip:'M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48',
send:'M22 2l-7 20-4-9-9-4ZM22 2L11 13',
shield:'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12l2 2 4-4',
zap:'M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z',
trend:'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',
home:'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
eye:'M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0'+C(12,12,3),
pen:'M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z',
grip:C(9,5,1)+C(9,12,1)+C(9,19,1)+C(15,5,1)+C(15,12,1)+C(15,19,1),
help:C(12,12,10)+'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01',
phone:R(5,2,14,20,2)+'M12 18h.01',monitor:R(2,3,20,14,2)+'M8 21h8M12 17v4',
pentool:'M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.59 7.59'+C(11,11,2),
code:'M16 18l6-6-6-6M8 6l-6 6 6 6',
db:'M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0',
lock:R(3,11,18,11,2)+'M7 11V7a5 5 0 0 1 10 0v4',x:'M18 6L6 18M6 6l12 12',
image:R(3,3,18,18,2)+C(9,9,2)+'M21 15l-3.09-3.09a2 2 0 0 0-2.82 0L6 21',
card:R(2,5,20,14,2)+'M2 10h20',
building:R(4,2,16,20,2)+'M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01',
video:'M16 13l5.22 3.48a.5.5 0 0 0 .78-.42V7.87a.5.5 0 0 0-.75-.43L16 10.5'+R(2,6,14,12,2),
layers:'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83zM2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17',
chart:'M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3',
settings:'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z'+C(12,12,3),
inbox:'M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z',
play:'M6 3l14 9-14 9z',
logout:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
trash:'M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
star:'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z',
mic:R(9,2,6,13,3)+'M19 10v2a7 7 0 0 1-14 0v-2M12 19v3',
link:'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
flag:'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7',
refresh:'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5',
kanban:'M6 5v11M12 5v6M18 5v14',target:C(12,12,10)+C(12,12,6)+C(12,12,2),
dollar:'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
smile:C(12,12,10)+'M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01',
quote:'M3 21c3 0 7-1 7-8V5c0-1.25-.76-2.02-2-2H4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .01-1 1.03V20c0 1 0 1 1 1zM15 21c3 0 7-1 7-8V5c0-1.25-.76-2.02-2-2h-4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z',
};

class Component extends DCLogic {
  renderVals() { return { ic: IC }; }
}
const CSS = ".as{margin:0;background:#E7E7EB}.as *{box-sizing:border-box}.as .m{font-family:'Instrument Sans Variable','IBM Plex Sans Arabic',system-ui,sans-serif;color:#14132E;background:#EFEFF4;-webkit-font-smoothing:antialiased;font-size:16px;max-width:430px;margin:0 auto;min-height:100vh;position:relative;overflow-x:clip}.as .m[dir=rtl]{font-family:'IBM Plex Sans Arabic','Instrument Sans Variable',sans-serif}.as .d{font-family:'Archivo Variable','IBM Plex Sans Arabic',sans-serif;font-stretch:112%;font-weight:760;letter-spacing:-0.025em}.as .m[dir=rtl] .d{font-family:'Reem Kufi Variable','IBM Plex Sans Arabic',sans-serif;font-stretch:100%;font-weight:700;letter-spacing:0}.as a{color:#29275F;text-decoration:none}.as button,.as input,.as textarea,.as select{font-family:inherit;color:inherit}.as :focus-visible{outline:3px solid #EF3B42;outline-offset:2px}.as svg.i{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}.as .row{display:flex;align-items:center}.as .noscroll{scrollbar-width:none}.as .noscroll::-webkit-scrollbar{display:none}.as .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:999px;font-size:15.5px;font-weight:600;border:1px solid transparent;cursor:pointer;text-decoration:none}.as .bp{background:#29275F;color:#FFFFFF}.as .bo{background:#FFFFFF;color:#14132E;border-color:#D3D3DF}.as .bg{background:#CA2228;color:#FFFFFF}.as .box{margin:8px 8px 0;border-radius:28px;background:#FFFFFF;padding:36px 20px}.as .tag{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:999px;font-size:12.5px;font-weight:600;white-space:nowrap}.as .ib{width:44px;height:44px;border-radius:999px;border:none;display:grid;place-items:center;cursor:pointer;background:transparent;color:inherit}.as .sheet{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:430px;z-index:60;background:#FFFFFF;border-radius:28px 28px 0 0;box-shadow:0 -20px 60px -20px rgba(20,19,46,.4);animation:shup .35s cubic-bezier(.2,.8,.2,1)}.as .scrim{position:fixed;inset:0;z-index:55;background:rgba(20,19,46,.45)}@keyframes shup{from{transform:translate(-50%,40px);opacity:0}}@media (prefers-reduced-motion:reduce){.as *{animation:none !important;transition:none !important}}.as{font-family:'Instrument Sans Variable',system-ui,sans-serif;background:#15143A;color:#E9E9EF;min-height:100vh;padding:40px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;-webkit-font-smoothing:antialiased}.as .p{border-radius:24px;background:#12121B;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);padding:26px;display:flex;flex-direction:column;gap:14px;min-height:380px}.as .k{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#EF3B42}.as .mut{color:#AAA9B6}.as .sk{background:linear-gradient(90deg,#171629 0%,#201F35 50%,#171629 100%);background-size:200% 100%;animation:sk 1.2s linear infinite;border-radius:10px}@keyframes sk{to{background-position:-200% 0}}.as .bo2{background:transparent;color:#FFFFFF;border-color:rgba(255,255,255,.28)}.as .trow{display:grid;grid-template-columns:1.4fr 1fr .8fr .8fr;gap:14px;align-items:center;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.06)}.as .chk{display:flex;gap:10px;align-items:center;font-size:14px}\n";

export default class Board extends Component {
  constructor(p) {
    super(p);
    if (this.state && "lang" in this.state && p.lang) this.state = { ...this.state, lang: p.lang };
  }
  componentDidUpdate(pp) {
    if (pp.lang !== this.props.lang && this.state && "lang" in this.state) this.setState({ lang: this.props.lang });
  }
  render() {
    let v = this.renderVals() || {};
    if (this.props.patch) v = this.props.patch(v, this) || v;
    v.__dir = this.props.lang === "ar" ? "rtl" : "ltr";
    const T = this.props.T || idT;
    return (<>
<style dangerouslySetInnerHTML={{ __html: CSS }} />
<div className="as">{" "}<section className="p" aria-label={T("Empty pipeline")}><span className="k">{T("Empty \u00b7 Leads")}</span>{" "}<div style={{"flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "textAlign": "center", "gap": "12px"}}>{" "}<LogoMark tone="color" size={76} />{" "}<b className="d" style={{"fontSize": "24px", "color": "#FFFFFF"}}>{T("No leads yet")}</b>{" "}<span className="mut" style={{"maxWidth": "380px", "lineHeight": "1.55", "fontSize": "15px"}}>{T("Projects sent from the website and WhatsApp land here, already scoped by BJB AI.")}</span>{" "}<div className="row" style={{"gap": "10px"}}><button className="btn bg"><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.plus}></path></svg>{T(" Add a lead by hand")}</button><button className="btn bo2"><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.link}></path></svg>{T(" Copy the project form link")}</button></div>{" "}</div></section>{" "}<section className="p" aria-label={T("Loading")} aria-busy="true"><span className="k">{T("Loading \u00b7 Projects table")}</span>{" "}<div className="row" style={{"gap": "10px"}}><span className="sk" style={{"height": "40px", "width": "220px"}}></span><span style={{"flex": "1"}}></span><span className="sk" style={{"height": "40px", "width": "120px"}}></span></div>{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "4px"}}><div className="trow"><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span></div><div className="trow"><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span></div><div className="trow"><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span></div><div className="trow"><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span><span className="sk" style={{"height": "16px"}}></span></div></div>{" "}<span className="mut" role="status" style={{"fontSize": "13.5px"}}>{T("Skeletons keep the layout still. After 8 seconds we say what is slow.")}</span></section>{" "}<section className="p" aria-label={T("Error")}><span className="k">{T("Error \u00b7 Invoices")}</span>{" "}<div role="alert" className="row" style={{"gap": "14px", "alignItems": "flex-start", "padding": "18px", "borderRadius": "18px", "background": "rgba(210,69,44,.12)", "boxShadow": "inset 0 0 0 1px rgba(210,69,44,.4)"}}><span style={{"color": "#FF8C78"}}><svg className="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg></span><span style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "6px"}}><b style={{"color": "#FFFFFF", "fontSize": "16px"}}>{T("We could not load invoices")}</b><span className="mut" style={{"fontSize": "14px", "lineHeight": "1.5"}}>{T("The bank sync did not answer. Your data is safe. Nothing was sent to clients.")}</span></span></div>{" "}<div className="row" style={{"gap": "10px"}}><button className="btn bg"><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.refresh}></path></svg>{T(" Try again")}</button><button className="btn bo2">{T("Open last saved copy (09:40)")}</button></div>{" "}<span className="mut" style={{"fontSize": "13px"}}>{T("Error code INV-504 \u00b7 copied to the team log automatically")}</span></section>{" "}<section className="p" aria-label={T("Receipt check failed")}><span className="k">{T("Needs a person \u00b7 Receipt check")}</span>{" "}<div className="row" style={{"gap": "14px"}}><span style={{"width": "52px", "height": "52px", "borderRadius": "14px", "background": "rgba(239,59,66,.16)", "color": "#EF3B42", "display": "grid", "placeItems": "center"}}><svg className="i" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.receipt}></path></svg></span><span style={{"flex": "1", "display": "flex", "flexDirection": "column"}}><b style={{"color": "#FFFFFF", "fontSize": "16px"}}>{T("Masrvi receipt \u00b7 Kitab \u00b7 invoice 2026-118")}</b><span className="mut" style={{"fontSize": "13.5px"}}>{T("Uploaded by the client 12 minutes ago \u00b7 sample")}</span></span></div>{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "9px", "padding": "14px 16px", "borderRadius": "16px", "background": "rgba(255,255,255,.04)"}}>{" "}<span className="chk"><span style={{"color": "#6A67A8"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.check}></path></svg></span>{T("Reference matches the invoice")}</span>{" "}<span className="chk"><span style={{"color": "#6A67A8"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.check}></path></svg></span>{T("Paid to BJB account")}</span>{" "}<span className="chk"><span style={{"color": "#FF8C78"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg></span><b style={{"color": "#FFFFFF"}}>{T("Amount is 90,000 MRU, invoice is 120,000 MRU")}</b></span></div>{" "}<div className="row" style={{"gap": "10px", "flexWrap": "wrap"}}><button className="btn bg">{T("Record as part payment")}</button><button className="btn bo2">{T("Reject with a note")}</button><button className="btn bo2"><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.msg}></path></svg>{T(" Ask the client")}</button></div>{" "}</section>{" "}</div>
</>);
  }
}
