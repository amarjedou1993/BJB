// Generated from MobileClientLive.dc.html by v13tools/dc2jsx.py. Do not edit by hand.
// @ts-nocheck
/* eslint-disable */
"use client";
import * as React from "react";
import { DCLogic, H, L, LogoMark, idT } from "../runtime";
import { DatePick, Pick } from "@/components/ui/pick";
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


/* What to say when the server refuses a form. The server names the field at fault and what is wrong
   with it (src/lib/form-error.ts): "invoice.lines.amount" + "range". The most precise entry wins:
   "field:issue", then "field", then the same without the form's name, then the code. */
const FORM_ERR = {
  // messages and notes
  'body': 'Write your message first.',
  'body:long': 'This message is too long. Keep it under 5,000 characters.',
  'reject.note': 'Write at least a few words so the client knows what to fix.',
  'reject.note:long': 'Keep the note under 500 characters.',
  // a new topic for a client
  'thread.projectId': 'Pick the project this message is for.',
  'thread.subject': 'Write a subject of 2 to 160 characters.',
  'thread.subject:long': 'Keep the subject under 160 characters.',
  'thread.milestoneId': 'Pick the milestone the client should approve.',
  // invoices
  'invoice.projectId': 'Pick the project to invoice.',
  'invoice.title': 'Give the invoice a title of 2 to 120 characters.',
  'invoice.dueOn': 'Pick a due date.',
  'invoice.lines': 'Add at least one line to the invoice.',
  'invoice.lines.title': 'Give each line a title of 2 to 120 characters.',
  'invoice.lines.detail': 'Keep each line’s detail under 200 characters.',
  'invoice.lines.amount': 'Write each line’s amount in MRU, from 1,000 to 100,000,000.',
  'part.amount': 'Write the amount received in MRU. It must be less than the invoice total: for the full amount, confirm the payment instead.',
  // leads and deals
  'lead.name': 'Write the contact’s name (2 to 80 characters).',
  'lead.business': 'Write the business name (2 to 120 characters).',
  'lead.phone': 'Write a phone number with 8 to 16 digits.',
  'lead.email': 'Write a valid email address, like name@company.mr, or leave it empty.',
  'lead.title': 'Write what they want to build (2 to 120 characters).',
  'lead.idea': 'Describe the project in a few words (5 characters or more).',
  'lead.value': 'Write the value in MRU, numbers only.',
  'lead.source': 'Pick where the lead came from.',
  'lead.status': 'Pick the stage of the deal.',
  'lead.replyIn': 'Pick the language to reply in.',
  'deal.value': 'Write the value in MRU, numbers only, up to 1,000,000,000.',
  'deal.title': 'Write what they want to build (2 to 120 characters).',
  // opening a client space
  'space.email': 'Write the client’s email address, like name@company.mr. The sign-in link goes there.',
  'space.name': 'Write the client’s name (2 to 80 characters).',
  'space.company': 'Write the company name (2 to 120 characters).',
  'space.project': 'Write the project name (2 to 120 characters).',
  // showcases
  'showcase.client': 'Write the client’s name. To hide it on the site, use “Hide the client’s name” in the case study.',
  'showcase.client:long': 'Keep the client’s name under 80 characters.',
  'showcase.title': 'Keep the title under 300 characters.',
  'showcase.outcome': 'Keep the result under 300 characters.',
  'showcase.slug': 'Keep the page address under 60 characters.',
  // client stories
  // careers: roles and applications
  'job.title': 'Write the role’s title in at least one language (3 to 90 characters).',
  'job.title:long': 'Keep the role’s title under 90 characters.',
  'job.summary': 'Write a short summary of the role in at least one language (10 to 300 characters).',
  'job.summary:long': 'Keep the summary under 300 characters.',
  'job.tasks': 'List what the person will do, one item per line, in at least one language.',
  'job.tasks:long': 'Keep the list of tasks under 3,000 characters.',
  'job.needs': 'List what you look for, one item per line, in at least one language.',
  'job.needs:long': 'Keep the list under 3,000 characters.',
  'note.text': 'Write the note first.',
  'note.text:long': 'Keep the note under 2,000 characters.',
  'applyReply.text': 'Write the message to send.',
  'applyReply.text:long': 'Keep the message under 3,000 characters.',
  'story.name': 'Keep the name under 60 characters.',
  'story.company': 'Keep the company under 60 characters.',
  'story.role': 'Keep the job title under 80 characters.',
  'story.quote': 'Keep what they say under 600 characters.',
  'story.statLabel': 'Keep the label under 80 characters.',
  'story.statValue': 'Keep the figure short: 24 characters at most.',
  'story.metrics.v': 'Keep each figure short: 24 characters at most.',
  'story.metrics.l': 'Keep each label under 80 characters.',
  // logos and the figures on the home page
  'logo.name': 'Give the logo a name: the company it belongs to.',
  'logo.name:long': 'Keep the logo’s name under 60 characters.',
  'logo.file': 'Use an SVG, PNG or WebP file up to 1 MB.',
  'logo.shape': 'Upload a logo file or pick a mark.',
  'stats.stats.v': 'Each figure needs a value of up to 12 characters.',
  'stats.stats.l': 'Keep each label under 300 characters.',
  // client space
  'request.description': 'Describe what you need in a sentence or two (10 characters or more).',
  'request.description:long': 'Keep the description under 5,000 characters. Attach a file for the details.',
  'request.budgetMru': 'Pick a budget between 50,000 and 1,500,000 MRU.',
  'request.kind': 'Pick what kind of request this is.',
  'request.timing': 'Pick when you need it.',
  'request.fileIds': 'Attach 20 files at most.',
  'review.stars': 'Pick a star rating from 1 to 5.',
  'review.text': 'Keep your review under 2,000 characters.',
  'receipt.method': 'Pick how you paid.',
  'receipt.fileId': 'Add a photo or PDF of your receipt.',
};
const CODE_ERR = {
  invalid: 'Something in this form is not right. Check it and try again.',
  gone: 'This was deleted or moved in the meantime. The page now shows the latest version.',
  auth: 'You were signed out. Sign in again to continue.',
  forbidden: 'Your account cannot do this.',
  state: 'This was already handled. The page now shows the latest state.',
};
/** The words for a refused form, or '' when there are none (the caller then falls back on its own). */
function formErrText(code, field, issue) {
  if (code === 'invalid' && field) {
    // story.quote.fr -> story.quote.fr, story.quote, then the same without the form's name: quote.fr, quote
    const parts = String(field).split('.'), names = [];
    for (let i = parts.length; i > 1; i--) names.push(parts.slice(0, i).join('.'));
    for (let i = parts.length; i > 1; i--) names.push(parts.slice(1, i).join('.'));
    names.push(parts[parts.length - 1]);
    for (const n of names) { if (issue && FORM_ERR[n + ':' + issue]) return FORM_ERR[n + ':' + issue]; if (FORM_ERR[n]) return FORM_ERR[n]; }
  }
  return CODE_ERR[code] || '';
}

// ---- shared by ClientLive and MobileClientLive: written by tools/make-client-live.py
const area = (vals, w, h, pad) => {
  vals = vals && vals.length > 1 ? vals : [0, 0];
  const max = Math.max(1, ...vals) * 1.1, step = w / (vals.length - 1);
  const pts = vals.map((v, i) => [i * step, h - pad - (v / max) * (h - pad * 2)]);
  let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2; d += ` C${cx} ${y0.toFixed(1)} ${cx} ${y1.toFixed(1)} ${x1} ${y1.toFixed(1)}`; }
  const last = pts[pts.length - 1];
  return { line: d, fill: `${d} L${w} ${h} L0 ${h} Z`, lx: last[0], ly: last[1].toFixed(1) };
};
const MAX_UPLOAD = 50 * 1024 * 1024;
const noExt = (n) => String(n || '').replace(/\.[^.]+$/, '');
const EXT_LOOK = (ext, folder) => {
  const e = String(ext || '').toUpperCase();
  if (['FIG', 'SKETCH', 'XD', 'AI', 'PSD'].includes(e)) return ['pentool', '#F1ECFB', '#6B3FA0'];
  if (['MP4', 'MOV', 'WEBM', 'M4V'].includes(e)) return ['play', '#14132E', '#FFFFFF'];
  if (['MP3', 'M4A', 'OGG', 'WAV'].includes(e)) return ['mic', '#14132E', '#FFFFFF'];
  if (['APK', 'IPA', 'APP'].includes(e)) return ['code', '#E9E9F3', '#29275F'];
  if (e === 'LINK') return ['link', '#E9E9F3', '#29275F'];
  if (['YAML', 'YML', 'JSON', 'SQL', 'XML'].includes(e)) return ['db', '#E6F1F7', '#0E5A8A'];
  if (['PNG', 'JPG', 'JPEG', 'GIF', 'WEBP', 'AVIF', 'SVG', 'HEIC'].includes(e)) return ['image', '#E6F1F7', '#0E5A8A'];
  if (['ZIP', 'RAR', '7Z'].includes(e)) return ['folder', '#FBE9EA', '#B01D22'];
  if (['XLSX', 'XLS', 'CSV', 'NUMBERS'].includes(e)) return ['grid', '#E4F4EC', '#0D7A50'];
  if (folder === 'Contracts') return ['shield', '#EFEFF3', '#3B3A55'];
  if (['PDF', 'DOC', 'DOCX', 'TXT', 'RTF', 'PAGES'].includes(e)) return ['file', '#FDECEC', '#B4462F'];
  return ['file', '#EFEFF3', '#3B3A55'];
};
const PAY_METHODS = [['bankily', 'Bankily', 'Instant', 'B', '#1F6FD1'], ['masrvi', 'Masrvi', 'Instant', 'M', '#D0632F'], ['sedad', 'Sedad', 'Instant', 'S', '#0D7A50'], ['transfer', 'Bank transfer', '1 to 2 days', 'T', '#3B3A55']];
const PAY_HELP = {
  bankily: 'Send {a} MRU to BJB SUARL on Bankily, merchant code {code}, with {n} as the note. Then upload the confirmation screenshot.',
  masrvi: 'Send {a} MRU to BJB SUARL on Masrvi, number {num}, with {n} as the reference. Then upload the confirmation screenshot.',
  sedad: 'Pay with Sedad using the reference {n}, then upload the receipt.',
  transfer: 'Transfer {a} MRU to BJB SUARL, IBAN {iban}, with {n} as the reference. Upload the transfer slip once it is sent.',
};
const ERRS = {
  big: 'Files must be 50 MB or less.',
  empty: 'This file is empty. Pick another one.',
  stars: 'Pick a star rating from 1 to 5.',
  net: 'Something went wrong. Check your connection and try again.',
  desc: 'Describe what you need in a sentence or two (10 characters or more).',
  mic: 'The microphone is not available on this device.',
};

class LiveBase extends DCLogic {
  get d() { return this.props.data || { empty: true, me: { name: '', first: '', a: 0, sub: '' }, threads: [], invoices: [], files: [], team: [] }; }
  get act() { return this.props.act || {}; }
  tx(s) { const T = this.props.T; return T ? T(s) : s; }
  tf(s, o) { return String(this.tx(s)).replace(/\{(\w+)\}/g, (_, k) => (o && o[k] != null ? o[k] : '')); }
  /** Runs one server call; `key` names the busy button and where an error shows. */
  async run(key, fn) {
    this.setState({ busy: key, err: '', errK: '', errF: '', errI: '' });
    try {
      const r = await fn();
      if (r && r.ok === false) { const e = new Error(r.error || 'net'); e.field = r.field; e.issue = r.issue; throw e; }
      this.setState({ busy: '' });
      return r || { ok: true };
    } catch (e) {
      const m = e && e.message;
      this.setState({ busy: '', err: ERRS[m] || CODE_ERR[m] ? m : 'net', errK: key, errF: (e && e.field) || '', errI: (e && e.issue) || '' });
      if ((m === 'state' || m === 'gone') && this.act.refresh) this.act.refresh();
      return null;
    }
  }
  async put(file, o) {
    if (file.size > MAX_UPLOAD) throw new Error('big');
    if (file.size === 0) throw new Error('empty');
    const r = await this.act.upload(file, o);
    if (!r || !r.id) throw new Error('net');
    return r;
  }
  errText() { const s = this.state, own = s.err !== 'invalid' && ERRS[s.err]; return this.tx(own || formErrText(s.err, s.errF, s.errI) || ERRS.net); }
  invStateL(i) { return !i ? null : this.state.paidL.includes(i.id) && (i.st === 'due' || i.st === 'rejected') ? 'checking' : i.st; }
  threadNeeds(t) {
    if (t.kind === 'approve') return t.needs && !this.state.okL.includes(t.id);
    if (t.kind === 'invoice') { const i = (this.d.invoices || []).find((x) => x.id === t.invoiceId); return ['due', 'rejected'].includes(this.invStateL(i)); }
    return false;
  }
  isRead(t) { return t.read || this.state.readL.includes(t.id); }
  markRead(id) {
    if (!id || this.state.readL.includes(id)) return;
    this.setState((s) => ({ readL: [...s.readL, id] }));
    const t = (this.d.threads || []).find((x) => x.id === id);
    if (t && !t.read && this.act.markRead) this.act.markRead(id);
  }
  async approveT(t) {
    if (!t) return;
    const r = await this.run('ap', () => this.act.approve(t.id));
    if (r) this.setState((s) => ({ okL: [...s.okL, t.id] }));
  }
  async replyT(t, text, changes) {
    const body = String(text || '').trim();
    if (!t || !body) return;
    const key = t.id;
    this.setState((s) => ({ rep: { ...s.rep, [key]: [...(s.rep[key] || []), body] }, draft: '', chg: false }));
    const r = await this.run('rp', () => this.act.reply({ threadId: t.id, body, changes: !!changes }));
    this.setState((s) => { const rep = { ...s.rep }; rep[key] = (rep[key] || []).filter((x) => x !== body); return r ? { rep } : { rep, draft: body }; });
  }
  async attachT(t, files) {
    if (!t || !files || !files.length) return;
    const list = Array.from(files);
    await this.run('rp', async () => {
      for (const f of list) {
        const up = await this.put(f, { projectId: this.d.P.id, folder: 'Requirements', threadId: t.id, silent: true });
        const r = await this.act.reply({ threadId: t.id, body: this.tf('Shared a file: {n}', { n: up.name }) });
        if (r && r.ok === false) throw new Error('net');
      }
      return { ok: true };
    });
  }
  async micT(t) {
    if (this.rec) { this.rec.stop(); return; }
    if (!t || typeof navigator === 'undefined' || !navigator.mediaDevices || typeof MediaRecorder === 'undefined') { this.setState({ err: 'mic', errK: 'rp' }); return; }
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { this.setState({ err: 'mic', errK: 'rp' }); return; }
    const chunks = [];
    const rec = new MediaRecorder(stream);
    this.rec = rec;
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = async () => {
      stream.getTracks().forEach((x) => x.stop());
      this.rec = null;
      this.setState({ recOn: false });
      const type = rec.mimeType || 'audio/webm';
      const ext = type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm';
      const stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
      const file = new File(chunks, `voice-note-${stamp}.${ext}`, { type });
      await this.attachT(t, [file]);
    };
    rec.start();
    this.setState({ recOn: true, err: '' });
  }
  async receipt(inv, method, files) {
    const f = files && files[0];
    if (!inv || !f) return;
    const r = await this.run('rc', async () => {
      const up = await this.put(f, { projectId: this.d.P.id, folder: 'Contracts', silent: true });
      return this.act.sendReceipt({ invoiceId: inv.id, method, fileId: up.id });
    });
    if (r) this.setState((s) => ({ paidL: [...s.paidL, inv.id] }));
  }
  async uploadFiles(files, folder) {
    const list = Array.from(files || []);
    if (!list.length) return;
    this.setState({ upl: { k: 'busy', n: list.length === 1 ? list[0].name : String(list.length) } });
    const r = await this.run('up', async () => {
      for (const f of list) await this.put(f, { projectId: this.d.P.id, folder: folder || 'Requirements' });
      return { ok: true };
    });
    this.setState({ upl: r ? { k: 'done', n: list.length === 1 ? list[0].name : String(list.length), many: list.length > 1 } : { k: 'fail', n: list[0].name }, fsel: 0, fk: this.state.fk + 1 });
    if (r && this.act.refresh) this.act.refresh();
  }
  async signOut() {
    try { if (this.props.authClient) await this.props.authClient.signOut(); } catch (e) {}
    window.location.assign('/' + (this.props.lang || 'fr') + '/sign-in');
  }
  baseState(p) {
    const d = (p && p.data) || {};
    const th = d.threads || [];
    const first = th.find((t) => t.needs) || th[0];
    const rv = d.fb && d.fb.review;
    const ASP = ['communication', 'design', 'on_time'];
    return {
      busy: '', err: '', errK: '', readL: [], okL: [], paidL: [], gone: [], flagL: {}, rep: {}, draft: '', chg: false, recOn: false,
      tid: first ? first.id : '', mk: 0, method: 'bankily', upl: null, fsel: 0, fk: 0,
      stars: rv ? rv.stars : 5, aspects: rv ? rv.aspects.map((a) => ASP.indexOf(a)).filter((i) => i >= 0) : [0, 1], review: rv ? rv.text : '', consent: rv ? rv.publicOk : true, fbDone: !!rv,
    };
  }
}

// ---- phone client space: written by tools/make-client-live.py
const TABS = [['home', 'Home', 'home'], ['inbox', 'Inbox', 'inbox'], ['files', 'Files', 'folder'], ['invoices', 'Invoices', 'receipt'], ['more', 'More', 'more']];
const M_TAG = { approve: ['#FBE9EA', '#7A1217'], ok: ['#E9E9F3', '#29275F'], due: ['#FDECE8', '#8A2A17'], build: ['#E8F1F7', '#0E5A8A'], design: ['#EEE8F7', '#4D2B78'], summary: ['#EEE8F7', '#4D2B78'] };
const M_AV = ['#0E5A8A', '#B0131B', '#0D7A50', '#B4462F', '#29275F', '#6B3FA0', '#3B3A55', '#B01D22'];
const M_INV = { due: ['#FBE9EA', '#7A1217'], checking: ['#E8F1F7', '#0E5A8A'], paid: ['#E9E9F3', '#29275F'], rejected: ['#FDECE8', '#8A2A17'] };
const PREFS = ['WhatsApp updates', 'Email updates', 'Weekly AI summary'];
const ini = (n) => String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const store = (k, v) => { try { if (v === undefined) return window.localStorage.getItem(k); window.localStorage.setItem(k, v); } catch (e) { return null; } return null; };

class Component extends LiveBase {
  constructor(p) {
    super(p);
    this.state = { ...this.baseState(p), tab: null, msg: false, filt: 0, tour: 0, tourDone: true, wa: true, prefs: [true, true, true], offline: false };
    this.lastFiles = null;
  }
  componentDidMount() {
    const prefs = store('bjb-prefs');
    this.setState({ tourDone: store('bjb-tour') === '1', offline: typeof navigator !== 'undefined' && navigator.onLine === false, prefs: prefs ? JSON.parse(prefs) : [true, true, true] });
    this.onNet = () => this.setState({ offline: !navigator.onLine });
    window.addEventListener('online', this.onNet);
    window.addEventListener('offline', this.onNet);
  }
  componentWillUnmount() {
    window.removeEventListener('online', this.onNet);
    window.removeEventListener('offline', this.onNet);
  }
  endTour(tab) { store('bjb-tour', '1'); this.setState({ tourDone: true, ...(tab ? { tab } : {}) }); }
  setPrefs(p) { store('bjb-prefs', JSON.stringify(p)); this.setState({ prefs: p }); }

  renderVals() {
    const s = this.state, d = this.d, set = (o) => () => this.setState(o), tx = (x) => this.tx(x), tf = (a, o) => this.tf(a, o);
    const lang = this.props.lang || d.lang || 'fr';
    const tab = s.tab || 'home';
    const empty = !!d.empty;
    const P = d.P || {};
    const TH = (d.threads || []).filter((t) => !s.gone.includes(t.id));
    const invs = d.invoices || [];
    const invOf = (id) => invs.find((i) => i.id === id);
    const needs = (t) => this.threadNeeds(t);
    const msgs = TH.filter((t) => s.filt === 0 || (s.filt === 1 && !this.isRead(t)) || (s.filt === 2 && needs(t)));
    const openT = (t) => () => {
      if (t.kind === 'invoice' && t.invoiceId) { this.markRead(t.id); this.setState({ tab: 'invoices', msg: false }); return; }
      this.setState({ tab: 'inbox', msg: true, tid: t.id, draft: '', chg: false, err: '' }); this.markRead(t.id); window.scrollTo(0, 0);
    };
    const M = s.msg ? TH.find((t) => t.id === s.tid) : null;
    const mile = M && M.milestone;
    const approvedNow = !!(M && M.kind === 'approve' && (s.okL.includes(M.id) || (mile && mile.status === 'approved')));
    const pic = M ? M.atts.find((a) => a.img) : null;
    const C = 2 * Math.PI * 38, pct = P.pct || 0;
    const team = d.team || [];
    const avC = (a) => (a < 0 ? '#6B3FA0' : M_AV[a % M_AV.length]);
    const chipOf = (t) => (t.kind === 'approve' && s.okL.includes(t.id) ? { k: 'ok', t: 'Approved' } : t.kind === 'invoice' && s.paidL.includes(t.invoiceId) ? { k: 'ok', t: 'Receipt sent' } : t.chip);
    // invoice shown on the invoices tab: the first one still open, else the newest
    const openInv = invs.find((i) => ['due', 'rejected'].includes(this.invStateL(i))) || invs.find((i) => this.invStateL(i) === 'checking');
    const cur = openInv || invs[0];
    const cst = this.invStateL(cur);
    const pay = d.pay || {};
    const method = PAY_METHODS.find((m) => m[0] === s.method) || PAY_METHODS[0];
    const lastBuild = TH.find((t) => t.kind === 'build' && t.build);
    const B = lastBuild ? lastBuild.build : null;
    const waits = (d.waits || []).filter((w) => !(w.done || (w.k === 'approve' && s.okL.includes(w.tid)) || (w.k === 'pay' && s.paidL.includes(w.iid))));
    const up = s.upl;
    const busy = (x) => s.busy === x;
    const errOn = (x) => !!s.err && s.errK === x;
    const unread = TH.filter((t) => !this.isRead(t)).length;
    const nDue = invs.filter((i) => ['due', 'rejected'].includes(this.invStateL(i))).length;
    const titles = { home: P.client || 'Home', inbox: 'Inbox', files: 'Files', invoices: 'Invoices', more: 'More' };
    const lead = (mile && mile.lead) || (d.ap && d.ap.lead) || 'BJB';
    return {
      ic: IC, lang, dir: lang === 'ar' ? 'rtl' : 'ltr', P,
      meN: { name: d.me ? d.me.name : '', ini: ini(d.me ? d.me.name : ''), line: [d.me && d.me.sub, d.me && d.me.email].filter(Boolean).join(' · ') },
      title: s.msg && tab === 'inbox' ? 'Message' : empty && tab === 'home' ? 'Your projects' : titles[tab],
      showBack: s.msg && tab === 'inbox', back: set({ msg: false }), hasUnread: unread > 0, toInbox: set({ tab: 'inbox', msg: false }),
      offline: s.offline, loading: false, noProject: empty, showProject: !empty,
      firstVisit: !empty && !s.tourDone, welcome: tf('Welcome, {n}', { n: d.me ? d.me.first : '' }),
      tour: ['Approve designs and builds from your inbox', 'Follow each milestone on this home screen', 'Pay invoices and upload receipts'].map((t, i) => ({ n: i + 1, t, bg: i <= s.tour ? '#29275F' : '#B8BDB8' })),
      tourBtn: s.tour >= 2 ? 'Open my inbox' : 'Next', nextTour: () => (s.tour >= 2 ? this.endTour('inbox') : this.setState({ tour: s.tour + 1 })), skipTour: () => this.endTour(),
      wa: s.prefs[0], waBg: s.prefs[0] ? '#29275F' : '#C7C7CD', waJust: s.prefs[0] ? 'flex-end' : 'flex-start', toggleWa: () => { const p = s.prefs.slice(); p[0] = !p[0]; this.setPrefs(p); },
      isHome: tab === 'home', pct, ringDash: `${((C * pct) / 100).toFixed(1)} ${C.toFixed(1)}`,
      heroSub: d.nm ? tf('Next: {m}, {d}', { m: d.nm.t, d: d.nm.date }) : P.metaLine,
      stages: (d.phases || []).map((ph) => ({ t: ph.t, m: ph.cls === 'done' ? '✓' : '', bg: ph.cls === 'done' ? '#EF3B42' : ph.cls === 'now' ? '#FFFFFF' : 'rgba(255,255,255,.2)', op: ph.cls ? 1 : 0.55 })),
      waiting: waits.map((w) => (w.k === 'pay'
        ? { t: w.t, d: w.s, i: IC.receipt, bg: '#FDECE8', c: '#8A2A17', go: set({ tab: 'invoices', msg: false }) }
        : { t: w.t, d: w.s, i: IC.check, bg: '#FBE9EA', c: '#7A1217', go: () => { const t = TH.find((x) => x.id === w.tid); if (t) openT(t)(); } })),
      bd: B ? { on: true, t: tf('Test build {v}', { v: B.ver }), when: B.when, url: B.url || '#', qr: B.qr, qrView: B.qrView } : { on: false },
      isInboxList: tab === 'inbox' && !s.msg, isMsg: tab === 'inbox' && !!M, inboxEmpty: msgs.length === 0,
      filters: ['All', 'Unread', 'Needs you'].map((t, i) => ({ t, on: s.filt === i, bg: s.filt === i ? '#14132E' : '#FFFFFF', c: s.filt === i ? '#FFFFFF' : '#14132E', pick: set({ filt: i }) })),
      msgs: msgs.map((t) => { const c = chipOf(t), cc = c ? M_TAG[c.k] || M_TAG.summary : ['transparent', 'transparent']; return { from: t.from, in: t.a < 0 ? 'AI' : ini(t.from), av: avC(t.a), time: t.time, subj: t.subj, prev: t.prev, tag: c ? c.t : '', tagBg: cc[0], tagC: cc[1], w: this.isRead(t) ? 500 : 700, open: openT(t) }; }),
      mm: M ? {
        in: M.a < 0 ? 'AI' : ini(M.from), c: avC(M.a), from: M.from, role: M.role, day: M.day, subj: M.subj, p1: M.p1, p2: M.p2,
        pic: pic ? pic.view : '', picL: pic ? noExt(pic.n) : '', band: !pic && !!(M.meta && M.meta.title), bandT: (M.meta && M.meta.title) || '',
        atts: M.atts.filter((a) => a !== pic).map((a) => ({ n: noExt(a.n), href: a.link ? a.url : a.view, icon: IC[a.ext === 'MP4' ? 'play' : a.link ? 'upr' : 'download'] })),
        reps: [...M.replies.map((r) => ({ who: r.who, time: r.time, t: r.t })), ...(s.rep[M.id] || []).map((t) => ({ who: tx('You'), time: tx('Sending'), t }))],
      } : {},
      draft: s.draft, onDraft: (e) => this.setState({ draft: e.target.value, chg: s.chg && !!e.target.value }), send: () => this.replyT(M, s.draft, s.chg),
      replyPh: M ? tf('Reply to {n}', { n: M.from.split(' ')[0] }) : '', busyRp: busy('rp'), errRp: errOn('rp') || errOn('ap'), errT: this.errText(),
      approved: approvedNow, needsApproval: !!(M && M.kind === 'approve' && mile && !approvedNow), approve: () => this.approveT(M), busyAp: busy('ap'),
      askChanges: () => { this.setState({ draft: tx('Could we change this: '), chg: true }); setTimeout(() => { const el = document.getElementById('m-mreply'); if (el) el.focus(); }, 30); },
      ap: { btn: tf(d.apL ? d.apL.btn : 'Approve {m}', { m: mile ? mile.title : '' }), doneH: tf(d.apL ? d.apL.doneH : '', { m: mile ? mile.title : '' }), doneS: d.apL ? d.apL.doneS : tf('{w} has been told.', { w: lead }) },
      isFiles: tab === 'files', filesEmpty: (d.files || []).length === 0,
      onFiles: (e) => { const f = Array.from(e.target.files || []); this.lastFiles = f; this.uploadFiles(f, 'Requirements'); e.target.value = ''; },
      upCls: busy('up') ? 'mbusy' : '', busyUp: busy('up'), upL: busy('up') ? tf('Uploading {n}…', { n: up ? up.n : '' }) : tx('Upload a file'),
      upDone: !!(up && up.k === 'done' && !busy('up')), upDoneT: up ? (up.many ? tf('{n} files uploaded', { n: up.n }) : tf('{n} uploaded', { n: up.n })) + ' ' + tx('The team has been told.') : '',
      uploadFailed: !!(up && up.k === 'fail'), failT: up ? tf('{n} did not upload', { n: up.n }) : '', failS: this.errText() + ' ' + tx('Your file is safe on your phone.'),
      retry: () => { if (this.lastFiles) this.uploadFiles(this.lastFiles, 'Requirements'); }, dismiss: set({ upl: null }),
      files: (d.files || []).map((f) => { const [, bg, c] = EXT_LOOK(f.ext, f.folder); return { n: f.n, ext: f.ext.slice(0, 4), bg, c, m: `${f.by} · ${f.d}`, href: f.ext === 'LINK' ? f.url : f.url, dl: tf('Download {n}', { n: f.n }), icon: f.ext === 'LINK' ? IC.upr : IC.download }; }),
      isInvoices: tab === 'invoices', noInv: !cur, hasCur: !!cur,
      rejected: cst === 'rejected', rejT: cur && cst === 'rejected' ? cur.rejWhy || cur.rcptLine : '',
      cur: cur ? {
        line: `${cur.no} · ${cur.what}`, amt: cur.amt, due: cst === 'paid' ? tf('Paid on {d}', { d: cur.paidOn }) : tf('Due {d}', { d: cur.due }), open: ['due', 'rejected'].includes(cst),
        doneT: cst === 'checking' ? `${pay.rcpt} ${pay.rcptS}` : cst === 'paid' ? cur.doneText : '',
      } : {},
      invTag: cst === 'checking' ? tx('Receipt sent, checking') : cur ? (cst === cur.st ? cur.stL : tx('Checking')) : '', invTagBg: (M_INV[cst] || M_INV.due)[0], invTagC: (M_INV[cst] || M_INV.due)[1],
      methods: PAY_METHODS.map(([key, n]) => ({ t: n, on: s.method === key, sh: s.method === key ? 'inset 0 0 0 2px #29275F' : 'inset 0 0 0 1px #D3D3DD', pick: set({ method: key }) })),
      payHelp: cur ? tf(PAY_HELP[method[0]], { a: cur.amt, n: cur.no, code: pay.bankily, num: pay.masrvi, iban: pay.iban }) : '',
      receiptBtn: busy('rc') ? tx('Sending the receipt…') : cst === 'rejected' ? tx('Upload a new receipt') : tx('Upload the receipt'),
      onReceipt: (e) => { const f = e.target.files; this.receipt(cur, s.method, f); e.target.value = ''; }, rcCls: busy('rc') ? 'mbusy' : '', busyRc: busy('rc'), errRc: errOn('rc'),
      invs: invs.filter((i) => i !== cur).map((i) => { const st = this.invStateL(i), c = M_INV[st] || M_INV.due; return { n: `${i.no} · ${i.what}`, d: st === 'paid' ? tf('Paid on {d}', { d: i.paidOn }) : tf('Due {d}', { d: i.due }), a: `${i.amt} MRU`, st: i.stL, bg: c[0], c: c[1] }; }),
      isMore: tab === 'more',
      langs: [['en', 'English'], ['fr', 'Français'], ['ar', 'العربية']].map(([code, t]) => ({ t, on: lang === code, bg: lang === code ? '#14132E' : '#EBEAF3', c: lang === code ? '#FFFFFF' : '#14132E', pick: () => {} })),
      prefs: PREFS.map((t, i) => ({ t, on: s.prefs[i], bg: s.prefs[i] ? '#29275F' : '#C7C7CD', j: s.prefs[i] ? 'flex-end' : 'flex-start', flip: () => { const p = s.prefs.slice(); p[i] = !p[i]; this.setPrefs(p); } })),
      links: [['Team and contacts', 'Contact.dc.html'], ['Privacy', 'Privacy.dc.html'], ['Help', 'Contact.dc.html']].map(([t, h]) => ({ t, h })),
      signOut: () => this.signOut(),
      tabs: TABS.map(([key, t, i]) => ({ t, i: IC[i], cls: tab === key ? 'on' : '', cur: tab === key ? 'page' : 'false', go: set({ tab: key, msg: false }), badge: !empty && ((key === 'inbox' && unread > 0) || (key === 'invoices' && nDue > 0)), n: key === 'inbox' ? unread : nDue })),
      team,
    };
  }
}
const CSS = ".app{margin:0;background:#E7E7EB}.app *{box-sizing:border-box}.app .m{font-family:'Instrument Sans Variable','Tajawal',system-ui,sans-serif;color:#14132E;background:#EFEFF4;-webkit-font-smoothing:antialiased;font-size:16px;max-width:430px;margin:0 auto;min-height:100vh;position:relative;overflow-x:clip}.app .m[dir=rtl]{font-family:'Tajawal','Instrument Sans Variable',sans-serif}.app .d{font-family:'Archivo Variable','Tajawal',sans-serif;font-stretch:112%;font-weight:760;letter-spacing:-0.025em}.app .m[dir=rtl] .d{font-family:'Tajawal','Tajawal',sans-serif;font-stretch:100%;font-weight:700;letter-spacing:0}.app a{color:#29275F;text-decoration:none}.app button,.app input,.app textarea,.app select{font-family:inherit;color:inherit}.app :focus-visible{outline:3px solid #EF3B42;outline-offset:2px}.app svg.i{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}.app .row{display:flex;align-items:center}.app .noscroll{scrollbar-width:none}.app .noscroll::-webkit-scrollbar{display:none}.app .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:999px;font-size:15.5px;font-weight:600;border:1px solid transparent;cursor:pointer;text-decoration:none}.app .bp{background:#29275F;color:#FFFFFF}.app .bo{background:#FFFFFF;color:#14132E;border-color:#D3D3DF}.app .bg{background:#CA2228;color:#FFFFFF}.app .box{margin:8px 8px 0;border-radius:28px;background:#FFFFFF;padding:36px 20px}.app .tag{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:999px;font-size:12.5px;font-weight:600;white-space:nowrap}.app .ib{width:44px;height:44px;border-radius:999px;border:none;display:grid;place-items:center;cursor:pointer;background:transparent;color:inherit}.app .sheet{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:430px;z-index:60;background:#FFFFFF;border-radius:28px 28px 0 0;box-shadow:0 -20px 60px -20px rgba(20,19,46,.4);animation:shup .35s cubic-bezier(.2,.8,.2,1)}.app .scrim{position:fixed;inset:0;z-index:55;background:rgba(20,19,46,.45)}@keyframes shup{from{transform:translate(-50%,40px);opacity:0}}@media (prefers-reduced-motion:reduce){.app *{animation:none !important;transition:none !important}}.app{max-width:430px;margin:0 auto;min-height:100vh;background:#EBEAF3;position:relative;padding-bottom:96px;font-family:'Instrument Sans Variable',system-ui,sans-serif;color:#14132E}.app .card{border-radius:24px;background:#FFFFFF;box-shadow:0 1px 2px rgba(20,19,46,.05)}.app .tabbar{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:430px;z-index:40;background:rgba(255,255,255,.94);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 -1px 0 rgba(20,19,46,.08);display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding:6px 6px 18px}.app .tb{min-height:54px;border:none;background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:11.5px;font-weight:600;cursor:pointer;color:#595961;position:relative}.app .tb.on{color:#29275F}.app .sk{background:linear-gradient(90deg,#DEDDE9 0%,#EDECF4 50%,#DEDDE9 100%);background-size:200% 100%;animation:sk 1.2s linear infinite;border-radius:12px}@keyframes sk{to{background-position:-200% 0}}.app .mshot{width:100%;height:100%;object-fit:cover;display:block}.app .mxerr{font-size:13px;font-weight:600;color:#8A2A17}.app .mbusy{opacity:.6;pointer-events:none}.app label.btn{cursor:pointer}.app .mrep{display:flex;flex-direction:column;gap:2px;padding:10px 0;border-top:1px solid #E8E8F0;font-size:14px;line-height:1.5}.app .mrep small{font-size:12px;color:#595961}.app .mcomp{display:flex;gap:8px;align-items:flex-end}.app .mcomp textarea{flex:1;min-height:48px;max-height:140px;border-radius:16px;border:1px solid #D3D3DD;padding:12px 14px;font-size:15px;resize:vertical;background:#FFFFFF}\n";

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
<div className="app" dir={v.dir} lang={v.lang}>{" "}<header className="row" style={{"position": "sticky", "top": "0", "zIndex": "30", "height": "60px", "padding": "0 12px 0 16px", "gap": "10px", "background": "rgba(235,234,243,.92)", "backdropFilter": "blur(14px)", "WebkitBackdropFilter": "blur(14px)"}}>{" "}{v.showBack ? <><button className="ib" onClick={v.back} aria-label={T("Back")} style={{"marginInlineStart": "-8px"}}><svg className="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button></> : null}{" "}<h1 className="d" style={{"flex": "1", "margin": "0", "fontSize": "22px"}}>{T(v.title)}</h1>{" "}<button className="ib" aria-label={T("Notifications")} style={{"position": "relative"}} onClick={v.toInbox}><svg className="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.bell}></path></svg>{v.hasUnread ? <><span style={{"position": "absolute", "top": "10px", "right": "11px", "width": "9px", "height": "9px", "borderRadius": "9px", "background": "#D2452C", "boxShadow": "0 0 0 2px #EBEAF3"}}></span></> : null}</button>{" "}<span style={{"width": "36px", "height": "36px", "borderRadius": "999px", "background": "#29275F", "color": "#FFFFFF", "display": "grid", "placeItems": "center", "fontSize": "13px", "fontWeight": "700"}} aria-label={T(v.meN?.name)}>{T(v.meN?.ini)}</span>{" "}</header>{" "}{v.offline ? <><div className="row" role="status" style={{"margin": "0 12px 10px", "gap": "10px", "padding": "12px 14px", "borderRadius": "16px", "background": "#14132E", "color": "#FFFFFF", "fontSize": "13.5px"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.refresh}></path></svg><span style={{"flex": "1"}}>{T("You are offline. You can read what is here. Send your changes again once you are back online.")}</span></div></> : null}{" "}{v.isHome ? <>{" "}<div style={{"padding": "0 12px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>{" "}{v.loading ? <><div className="card" style={{"padding": "18px", "display": "flex", "flexDirection": "column", "gap": "12px"}} aria-busy="true" aria-label={T("Loading")}><span className="sk" style={{"height": "22px", "width": "60%"}}></span><span className="sk" style={{"height": "120px"}}></span><span className="sk" style={{"height": "56px"}}></span><span className="sk" style={{"height": "56px"}}></span></div></> : null}{" "}{v.noProject ? <><div className="card" style={{"padding": "26px 20px", "display": "flex", "flexDirection": "column", "alignItems": "center", "textAlign": "center", "gap": "12px"}}><LogoMark tone="color" size={72} /><b className="d" style={{"fontSize": "22px"}}>{T("No project yet")}</b><span style={{"fontSize": "14.5px", "lineHeight": "1.5", "color": "#4A4964"}}>{T("When BJB sends your plan, it will appear here with its milestones, files and invoices.")}</span><L className="btn bp" href={H("StartProject.dc.html")} style={{"width": "100%", "minHeight": "52px"}}>{T("Start a project")}</L><L href={H("Contact.dc.html")} style={{"fontSize": "14.5px", "fontWeight": "600", "minHeight": "44px", "display": "inline-flex", "alignItems": "center"}}>{T("Talk to the team")}</L></div></> : null}{" "}{v.showProject ? <>{" "}{v.firstVisit ? <><div className="card" style={{"padding": "18px", "display": "flex", "flexDirection": "column", "gap": "12px", "background": "#FCEBEC"}}><b className="d" style={{"fontSize": "20px"}}>{T(v.welcome)}</b><span style={{"fontSize": "14.5px", "lineHeight": "1.5", "color": "#3B3B42"}}>{T("This is your project space. Here you approve designs, follow each milestone, message the team and pay invoices.")}</span><ol style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "8px"}}>{(v.tour || []).map((tr, tr__i) => <React.Fragment key={tr__i}><li className="row" style={{"gap": "10px", "fontSize": "14px"}}><span style={{"width": "26px", "height": "26px", "borderRadius": "999px", "background": tr?.bg, "color": "#FFFFFF", "display": "grid", "placeItems": "center", "fontSize": "12px", "fontWeight": "700", "flex": "none"}}>{T(tr?.n)}</span><span style={{"flex": "1"}}>{T(tr?.t)}</span></li></React.Fragment>)}</ol><div className="row" style={{"gap": "8px"}}><button className="btn bp" onClick={v.nextTour} style={{"flex": "1", "minHeight": "48px"}}>{T(v.tourBtn)}</button><button className="btn bo" onClick={v.skipTour} style={{"minHeight": "48px"}}>{T("Skip")}</button></div><div className="row" style={{"gap": "10px", "paddingTop": "4px", "borderTop": "1px solid rgba(20,19,46,.08)", "fontSize": "13.5px"}}><span style={{"flex": "1"}}>{T("Get updates on WhatsApp")}</span><button role="switch" aria-checked={v.wa} onClick={v.toggleWa} aria-label={T("WhatsApp updates")} style={{"width": "52px", "height": "32px", "borderRadius": "999px", "border": "none", "padding": "3px", "background": v.waBg, "cursor": "pointer", "display": "flex", "justifyContent": v.waJust}}><span style={{"width": "26px", "height": "26px", "borderRadius": "999px", "background": "#FFFFFF"}}></span></button></div></div></> : null}{" "}<div className="card" style={{"padding": "18px", "background": "linear-gradient(160deg,#29275F 0%,#15143A 100%)", "color": "#FFFFFF", "position": "relative", "overflow": "hidden"}}>{" "}<svg width="100%" height="100%" aria-hidden="true" style={{"position": "absolute", "inset": "0"}}><defs><pattern id="m-mlat" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 4 40 22 22 40 4 22Z" fill="none" stroke="#FFFFFF" strokeOpacity=".08"></path></pattern></defs><rect width="100%" height="100%" fill="url(#m-mlat)"></rect></svg>{" "}<div style={{"position": "relative", "display": "flex", "flexDirection": "column", "gap": "14px"}}>{" "}<div className="row" style={{"gap": "10px"}}><span style={{"width": "40px", "height": "40px", "borderRadius": "12px", "background": "rgba(255,255,255,.12)", "display": "grid", "placeItems": "center"}}><svg width="20" height="20" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 9.5 22.5 16 16 22.5 9.5 16Z" fill="#EF3B42"></path></svg></span><span style={{"flex": "1", "display": "flex", "flexDirection": "column"}}><b style={{"fontSize": "16px"}}>{T(v.P?.title)}</b><span style={{"fontSize": "12.5px", "color": "#B8B7C4"}}>{T(v.heroSub)}</span></span></div>{" "}<div className="row" style={{"gap": "16px"}}><svg width="92" height="92" viewBox="0 0 92 92" role="img" aria-label={T(`${v.pct ?? ''} percent done`)}><circle cx="46" cy="46" r="38" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="9"></circle><circle cx="46" cy="46" r="38" fill="none" stroke="#EF3B42" strokeWidth="9" strokeLinecap="round" strokeDasharray={v.ringDash} transform="rotate(-90 46 46)"></circle><text x="46" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily="Archivo Variable,sans-serif">{T(v.pct)}{T("%")}</text></svg>{" "}<ol style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "6px", "flex": "1", "fontSize": "13.5px"}}>{(v.stages || []).map((sg, sg__i) => <React.Fragment key={sg__i}><li className="row" style={{"gap": "8px", "opacity": sg?.op}}><span style={{"width": "18px", "height": "18px", "borderRadius": "999px", "background": sg?.bg, "display": "grid", "placeItems": "center", "fontSize": "10px", "color": "#14132E", "flex": "none"}}>{T(sg?.m)}</span>{T(sg?.t)}</li></React.Fragment>)}</ol></div>{" "}</div></div>{" "}<b style={{"fontSize": "15px", "padding": "6px 4px 0"}}>{T("Waiting for you")}</b>{" "}{(v.waiting || []).map((w, w__i) => <React.Fragment key={w__i}><button onClick={w?.go} className="card row" style={{"width": "100%", "border": "none", "padding": "14px", "gap": "12px", "textAlign": "start", "cursor": "pointer", "minHeight": "72px"}}><span style={{"width": "44px", "height": "44px", "borderRadius": "14px", "background": w?.bg, "color": w?.c, "display": "grid", "placeItems": "center", "flex": "none"}}><svg className="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={w?.i}></path></svg></span><span style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "2px"}}><b style={{"fontSize": "15px"}}>{T(w?.t)}</b><span style={{"fontSize": "13px", "color": "#5D5C75"}}>{T(w?.d)}</span></span><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></button></React.Fragment>)}{" "}{v.bd?.on ? <><div className="card row" style={{"padding": "14px", "gap": "14px"}}><span style={{"width": "64px", "height": "64px", "borderRadius": "12px", "background": "#FFFFFF", "display": "grid", "placeItems": "center", "flex": "none", "boxShadow": "inset 0 0 0 1px #DCDCE6"}}><svg width="54" height="54" viewBox={v.bd?.qrView} shapeRendering="crispEdges" role="img" aria-label={T("QR code to install the staging app")}><path d={v.bd?.qr} fill="#14132E"></path></svg></span><span style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "3px"}}><b style={{"fontSize": "15px"}}>{T(v.bd?.t)}</b><span style={{"fontSize": "13px", "color": "#5D5C75"}}>{T(v.bd?.when)}</span></span><L className="btn bo" href={H(v.bd?.url, "m-")} target="_blank" rel="noopener" style={{"minHeight": "44px", "padding": "0 14px", "fontSize": "14px"}}>{T("Open")}</L></div></> : null}{" "}</> : null}{" "}</div>{" "}</> : null}{" "}{v.isInboxList ? <>{" "}<div style={{"padding": "0 12px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>{" "}<div role="group" aria-label={T("Filter")} className="row" style={{"gap": "6px"}}>{(v.filters || []).map((f, f__i) => <React.Fragment key={f__i}><button onClick={f?.pick} aria-pressed={f?.on} style={{"height": "40px", "padding": "0 14px", "borderRadius": "999px", "border": "none", "fontSize": "13.5px", "fontWeight": "600", "cursor": "pointer", "background": f?.bg, "color": f?.c}}>{T(f?.t)}</button></React.Fragment>)}</div>{" "}{v.inboxEmpty ? <><div className="card" style={{"padding": "30px 20px", "textAlign": "center", "display": "flex", "flexDirection": "column", "gap": "8px", "alignItems": "center"}}><span style={{"width": "56px", "height": "56px", "borderRadius": "18px", "background": "#E9E9F3", "color": "#29275F", "display": "grid", "placeItems": "center"}}><svg className="i" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.inbox}></path></svg></span><b className="d" style={{"fontSize": "20px"}}>{T("All caught up")}</b><span style={{"fontSize": "14px", "color": "#5D5C75", "lineHeight": "1.5"}}>{T("Messages, approvals and invoices from the team will land here.")}</span></div></> : null}{" "}<div className="card" style={{"overflow": "hidden"}}>{(v.msgs || []).map((m, m__i) => <React.Fragment key={m__i}><button onClick={m?.open} className="row" style={{"width": "100%", "border": "none", "background": "transparent", "padding": "14px", "gap": "12px", "textAlign": "start", "cursor": "pointer", "borderBottom": "1px solid #E8E8F0", "alignItems": "flex-start"}}><span style={{"width": "42px", "height": "42px", "borderRadius": "999px", "background": m?.av, "color": "#FFFFFF", "display": "grid", "placeItems": "center", "fontSize": "13px", "fontWeight": "700", "flex": "none"}}>{T(m?.in)}</span><span style={{"flex": "1", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "3px"}}><span className="row" style={{"gap": "6px"}}><b style={{"flex": "1", "fontSize": "14.5px"}}>{T(m?.from)}</b><span style={{"fontSize": "12px", "color": "#595961"}}>{T(m?.time)}</span></span><b style={{"fontSize": "14px", "fontWeight": m?.w}}>{T(m?.subj)}</b><span style={{"fontSize": "13px", "color": "#5D5C75", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>{T(m?.prev)}</span><span className="tag" style={{"alignSelf": "flex-start", "background": m?.tagBg, "color": m?.tagC, "marginTop": "3px"}}>{T(m?.tag)}</span></span></button></React.Fragment>)}</div>{" "}</div>{" "}</> : null}{" "}{v.isMsg ? <>{" "}<article style={{"padding": "0 12px 84px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>{" "}<div className="card" style={{"padding": "18px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>{" "}<div className="row" style={{"gap": "10px"}}><span style={{"width": "42px", "height": "42px", "borderRadius": "999px", "background": v.mm?.c, "color": "#FFFFFF", "display": "grid", "placeItems": "center", "fontSize": "13px", "fontWeight": "700"}}>{T(v.mm?.in)}</span><span style={{"flex": "1", "display": "flex", "flexDirection": "column"}}><b style={{"fontSize": "15px"}}>{T(v.mm?.from)}</b><span style={{"fontSize": "12.5px", "color": "#5D5C75"}}>{T(v.mm?.role)}{T(" \u00b7 ")}{T(v.mm?.day)}</span></span></div>{" "}<h2 className="d" style={{"margin": "0", "fontSize": "24px", "lineHeight": "1.12"}}>{T(v.mm?.subj)}</h2>{" "}<p style={{"margin": "0", "fontSize": "15px", "lineHeight": "1.6", "color": "#2B2B33", "whiteSpace": "pre-line"}}>{T(v.mm?.p1)}</p>{" "}{v.mm?.pic ? <><L href={H(v.mm?.pic, "m-")} target="_blank" rel="noopener" style={{"borderRadius": "18px", "background": "linear-gradient(160deg,#29275F,#15143A)", "height": "170px", "display": "block", "overflow": "hidden"}}><img className="mshot" src={v.mm?.pic} alt={T(v.mm?.picL)} loading="lazy" /></L></> : null}{v.mm?.band ? <><div style={{"borderRadius": "18px", "background": "linear-gradient(160deg,#29275F,#15143A)", "height": "170px", "display": "grid", "placeItems": "center", "color": "#FFFFFF", "fontSize": "13.5px", "padding": "0 20px", "textAlign": "center"}}>{T(v.mm?.bandT)}</div></> : null}{" "}{v.mm?.p2 ? <><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "1.6", "color": "#2B2B33", "whiteSpace": "pre-line"}}>{T(v.mm?.p2)}</p></> : null}{" "}{(v.mm?.atts || []).map((at, at__i) => <React.Fragment key={at__i}><L className="btn bo" href={H(at?.href, "m-")} target="_blank" rel="noopener" style={{"minHeight": "48px"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={at?.icon}></path></svg>{T(at?.n)}</L></React.Fragment>)}{" "}{(v.mm?.reps || []).map((r, r__i) => <React.Fragment key={r__i}><div className="mrep"><small>{T(r?.who)}{T(" \u00b7 ")}{T(r?.time)}</small><span>{T(r?.t)}</span></div></React.Fragment>)}{" "}<div className="mcomp"><textarea id="m-mreply" rows="1" value={v.draft} onChange={v.onDraft} placeholder={T(v.replyPh)} aria-label={T("Reply")} /><button className="btn bp" onClick={v.send} disabled={v.busyRp} aria-busy={v.busyRp} aria-label={T("Send reply")} style={{"minHeight": "48px", "padding": "0 16px"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.send}></path></svg></button></div>{" "}{v.errRp ? <><span className="mxerr" role="alert">{T(v.errT)}</span></> : null}{" "}</div>{" "}{v.approved ? <><div className="card row" role="status" style={{"padding": "14px", "gap": "10px", "background": "#E9E9F3", "color": "#29275F", "fontWeight": "600", "fontSize": "14.5px"}}><svg className="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.check}></path></svg><span>{T(v.ap?.doneH)}{T(" ")}{T(v.ap?.doneS)}</span></div></> : null}{" "}</article>{" "}{v.needsApproval ? <><div style={{"position": "fixed", "left": "50%", "transform": "translateX(-50%)", "bottom": "78px", "width": "100%", "maxWidth": "430px", "zIndex": "35", "padding": "10px 12px", "display": "flex", "gap": "8px", "background": "linear-gradient(180deg,rgba(235,234,243,0) 0%,#EBEAF3 30%)"}}><button className="btn bo" onClick={v.askChanges} style={{"flex": "1", "minHeight": "52px"}}>{T("Ask for changes")}</button><button className="btn bp" onClick={v.approve} disabled={v.busyAp} aria-busy={v.busyAp} style={{"flex": "1.3", "minHeight": "52px"}}>{T(v.ap?.btn)}</button></div></> : null}{" "}</> : null}{" "}{v.isFiles ? <>{" "}<div style={{"padding": "0 12px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>{" "}<label className={`btn bp ${v.upCls ?? ''}`} style={{"minHeight": "52px"}} aria-busy={v.busyUp}><input type="file" className="xfile" multiple onChange={v.onFiles} /><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.upload}></path></svg>{T(v.upL)}</label>{" "}{v.upDone ? <><div className="card row" role="status" style={{"padding": "14px", "gap": "10px", "background": "#E9E9F3", "color": "#29275F", "fontWeight": "600", "fontSize": "14px"}}><svg className="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.check}></path></svg><span>{T(v.upDoneT)}</span></div></> : null}{" "}{v.uploadFailed ? <><div className="card row" role="alert" style={{"padding": "14px", "gap": "12px", "background": "#FDECE8", "color": "#8A2A17", "alignItems": "flex-start"}}><svg className="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4M12 17v.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path></svg><span style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "4px", "fontSize": "14px"}}><b>{T(v.failT)}</b><span style={{"color": "#5E3A31"}}>{T(v.failS)}</span><span className="row" style={{"gap": "14px", "marginTop": "4px"}}><button onClick={v.retry} style={{"border": "none", "background": "transparent", "color": "#8A2A17", "fontWeight": "700", "fontSize": "14px", "minHeight": "40px", "cursor": "pointer", "padding": "0"}}>{T("Try again")}</button><button onClick={v.dismiss} style={{"border": "none", "background": "transparent", "color": "#5E3A31", "fontSize": "14px", "minHeight": "40px", "cursor": "pointer", "padding": "0"}}>{T("Remove")}</button></span></span></div></> : null}{" "}{v.filesEmpty ? <><div className="card" style={{"padding": "30px 20px", "textAlign": "center", "display": "flex", "flexDirection": "column", "gap": "8px", "alignItems": "center"}}><span style={{"width": "56px", "height": "56px", "borderRadius": "18px", "background": "#FCEBEC", "color": "#7A1217", "display": "grid", "placeItems": "center"}}><svg className="i" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.folder}></path></svg></span><b className="d" style={{"fontSize": "20px"}}>{T("No files yet")}</b><span style={{"fontSize": "14px", "color": "#5D5C75", "lineHeight": "1.5"}}>{T("Designs, builds and documents shared by the team, and files you upload, appear here.")}</span></div></> : null}{" "}<div className="card" style={{"overflow": "hidden"}}>{(v.files || []).map((f, f__i) => <React.Fragment key={f__i}><div className="row" style={{"gap": "12px", "padding": "12px 14px", "borderBottom": "1px solid #E8E8F0", "minHeight": "64px"}}><span style={{"width": "40px", "height": "40px", "borderRadius": "12px", "background": f?.bg, "color": f?.c, "display": "grid", "placeItems": "center", "flex": "none", "fontSize": "11px", "fontWeight": "800"}}>{T(f?.ext)}</span><span style={{"flex": "1", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "2px"}}><b style={{"fontSize": "14px", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>{T(f?.n)}</b><span style={{"fontSize": "12.5px", "color": "#595961"}}>{T(f?.m)}</span></span><L className="ib" href={H(f?.href, "m-")} target="_blank" rel="noopener" aria-label={T(f?.dl)} style={{"color": "#14132E"}}><svg className="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={f?.icon}></path></svg></L></div></React.Fragment>)}</div>{" "}</div>{" "}</> : null}{" "}{v.isInvoices ? <>{" "}<div style={{"padding": "0 12px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>{" "}{v.rejected ? <><div className="card row" role="alert" style={{"padding": "14px", "gap": "12px", "background": "#FDECE8", "color": "#8A2A17", "alignItems": "flex-start"}}><svg className="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.receipt}></path></svg><span style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "4px", "fontSize": "14px"}}><b>{T("Receipt not accepted")}</b><span style={{"color": "#5E3A31"}}>{T(v.rejT)}</span></span></div></> : null}{" "}{v.noInv ? <><div className="card" style={{"padding": "30px 20px", "textAlign": "center", "display": "flex", "flexDirection": "column", "gap": "8px", "alignItems": "center"}}><span style={{"width": "56px", "height": "56px", "borderRadius": "18px", "background": "#E9E9F3", "color": "#29275F", "display": "grid", "placeItems": "center"}}><svg className="i" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.receipt}></path></svg></span><b className="d" style={{"fontSize": "20px"}}>{T("No invoices yet")}</b><span style={{"fontSize": "14px", "color": "#5D5C75", "lineHeight": "1.5"}}>{T("Invoices appear here when a milestone is billed.")}</span></div></> : null}{" "}{v.hasCur ? <><div className="card" style={{"padding": "18px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>{" "}<div className="row" style={{"justifyContent": "space-between"}}><span style={{"fontSize": "13px", "color": "#5D5C75"}}>{T(v.cur?.line)}</span><span className="tag" style={{"background": v.invTagBg, "color": v.invTagC}}>{T(v.invTag)}</span></div>{" "}<b className="d" style={{"fontSize": "34px"}}>{T(v.cur?.amt)}{T(" MRU")}</b>{" "}<span style={{"fontSize": "13.5px", "color": "#5D5C75"}}>{T(v.cur?.due)}</span>{" "}{v.cur?.open ? <><b style={{"fontSize": "14.5px", "marginTop": "4px"}}>{T("Pay with")}</b>{" "}<div role="radiogroup" aria-label={T("Payment method")} style={{"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "8px"}}>{(v.methods || []).map((me, me__i) => <React.Fragment key={me__i}><button role="radio" aria-checked={me?.on} onClick={me?.pick} style={{"minHeight": "56px", "borderRadius": "16px", "border": "none", "boxShadow": me?.sh, "background": "#FFFFFF", "fontWeight": "600", "fontSize": "14.5px", "cursor": "pointer"}}>{T(me?.t)}</button></React.Fragment>)}</div>{" "}<div style={{"borderRadius": "16px", "background": "#EBEAF3", "padding": "14px", "fontSize": "13.5px", "lineHeight": "1.55", "color": "#3B3B42"}}>{T(v.payHelp)}</div>{" "}<label className={`btn bp ${v.rcCls ?? ''}`} style={{"minHeight": "54px"}} aria-busy={v.busyRc}><input type="file" className="xfile" accept="image/*,application/pdf" onChange={v.onReceipt} /><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.upload}></path></svg>{T(v.receiptBtn)}</label>{" "}{v.errRc ? <><span className="mxerr" role="alert">{T(v.errT)}</span></> : null}</> : null}{" "}{v.cur?.doneT ? <><div style={{"borderRadius": "16px", "background": "#E9E9F3", "padding": "14px", "fontSize": "13.5px", "lineHeight": "1.55", "color": "#29275F", "fontWeight": "600"}} role="status">{T(v.cur?.doneT)}</div></> : null}{" "}</div></> : null}{" "}<div className="card" style={{"overflow": "hidden"}}>{(v.invs || []).map((iv, iv__i) => <React.Fragment key={iv__i}><div className="row" style={{"gap": "12px", "padding": "14px", "borderBottom": "1px solid #E8E8F0"}}><span style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "2px"}}><b style={{"fontSize": "14.5px"}}>{T(iv?.n)}</b><span style={{"fontSize": "12.5px", "color": "#595961"}}>{T(iv?.d)}</span></span><b style={{"fontSize": "14.5px"}}>{T(iv?.a)}</b><span className="tag" style={{"background": iv?.bg, "color": iv?.c}}>{T(iv?.st)}</span></div></React.Fragment>)}</div>{" "}</div>{" "}</> : null}{" "}{v.isMore ? <>{" "}<div style={{"padding": "0 12px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>{" "}<div className="card row" style={{"padding": "16px", "gap": "12px"}}><span style={{"width": "52px", "height": "52px", "borderRadius": "999px", "background": "#29275F", "color": "#FFFFFF", "display": "grid", "placeItems": "center", "fontWeight": "700"}}>{T(v.meN?.ini)}</span><span style={{"display": "flex", "flexDirection": "column", "minWidth": "0"}}><b style={{"fontSize": "16px"}}>{T(v.meN?.name)}</b><span style={{"fontSize": "13px", "color": "#5D5C75", "overflow": "hidden", "textOverflow": "ellipsis"}}>{T(v.meN?.line)}</span></span></div>{" "}<div className="card" style={{"padding": "6px 16px"}}><b style={{"display": "block", "fontSize": "13px", "color": "#5D5C75", "padding": "10px 0 4px"}}>{T("Language")}</b><div role="radiogroup" aria-label={T("Language")} className="row" style={{"gap": "6px", "paddingBottom": "12px"}}>{(v.langs || []).map((l, l__i) => <React.Fragment key={l__i}><button role="radio" aria-checked={l?.on} onClick={l?.pick} style={{"flex": "1", "height": "44px", "borderRadius": "12px", "border": "none", "fontWeight": "600", "cursor": "pointer", "background": l?.bg, "color": l?.c}}>{T(l?.t)}</button></React.Fragment>)}</div></div>{" "}<div className="card" style={{"overflow": "hidden"}}>{(v.prefs || []).map((p, p__i) => <React.Fragment key={p__i}><div className="row" style={{"gap": "12px", "padding": "0 16px", "minHeight": "60px", "borderBottom": "1px solid #E8E8F0"}}><span style={{"flex": "1", "fontSize": "15px"}}>{T(p?.t)}</span><button role="switch" aria-checked={p?.on} onClick={p?.flip} aria-label={T(p?.t)} style={{"width": "52px", "height": "32px", "borderRadius": "999px", "border": "none", "padding": "3px", "background": p?.bg, "cursor": "pointer", "display": "flex", "justifyContent": p?.j}}><span style={{"width": "26px", "height": "26px", "borderRadius": "999px", "background": "#FFFFFF"}}></span></button></div></React.Fragment>)}</div>{" "}<div className="card" style={{"overflow": "hidden"}}>{(v.links || []).map((lk, lk__i) => <React.Fragment key={lk__i}><L href={H(lk?.h, "m-")} className="row" style={{"gap": "12px", "padding": "0 16px", "minHeight": "56px", "borderBottom": "1px solid #E8E8F0", "color": "#14132E", "fontSize": "15px"}}><span style={{"flex": "1"}}>{T(lk?.t)}</span><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg></L></React.Fragment>)}</div>{" "}<button className="btn bo" onClick={v.signOut} style={{"minHeight": "52px", "color": "#8A2A17"}}>{T("Sign out")}</button>{" "}</div>{" "}</> : null}{" "}<nav className="tabbar" aria-label={T("Client space")}>{" "}{(v.tabs || []).map((tb, tb__i) => <React.Fragment key={tb__i}><button className={`tb ${tb?.cls ?? ''}`} onClick={tb?.go} aria-current={tb?.cur}><svg className="i" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d={tb?.i}></path></svg>{T(tb?.t)}{tb?.badge ? <><span style={{"position": "absolute", "top": "4px", "left": "calc(50% + 6px)", "minWidth": "18px", "height": "18px", "padding": "0 5px", "borderRadius": "9px", "background": "#D2452C", "color": "#FFFFFF", "fontSize": "11px", "display": "grid", "placeItems": "center"}}>{T(tb?.n)}</span></> : null}</button></React.Fragment>)}{" "}</nav>{" "}</div>
</>);
  }
}
