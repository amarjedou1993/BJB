// Generated from MobileAdminLive.dc.html by v13tools/dc2jsx.py. Do not edit by hand.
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


const NEEDS = [['Confirm a Bankily receipt', 'Fleetline · 135,000 MRU · all checks pass', 'Confirm', 'receipt', '#2A2942', '#B4B3CE', 'inbox'], ['New lead with a fit of 92', 'Dunefield farm co-op · scoped by BJB AI', 'Reply', 'target', '#4A1013', '#ED5D64', 'lead'], ['Sihha asks for a smaller first phase', 'Proposal opened 4 times', 'Answer', 'layers', '#2C2350', '#C8B8F0', 'inbox'], ['2 reviews waiting', 'Kitab and Saltpan Energy', 'Review', 'star', '#4A1013', '#ED5D64', 'inbox']];
const ITEMS = [['New lead: Dunefield farm co-op', 'Fit 92 · AI-drafted reply ready', 'target', '#4A1013', '#ED5D64', '09:40', 'lead'], ['Receipt from Fleetline', 'Bankily · 135,000 MRU · matches INV-0043', 'receipt', '#2A2942', '#B4B3CE', '09:12', ''], ['Review from Khadija M.', '“Weekly demos meant no surprises.” · 5 stars', 'star', '#4A1013', '#ED5D64', '08:30', ''], ['Proposal read: Sihha', 'Opened 4 times · most time on Phase 2', 'eye', '#2C2350', '#C8B8F0', 'Yest.', ''], ['Weekly AI report', '3 projects on track, 1 at risk', 'spark', '#2C2350', '#C8B8F0', 'Mon', ''], ['Late invoice: Ksar Telecom', 'INV-0039 · 6 days late · reminder ready', 'receipt', '#4A1E14', '#F5A08C', 'Sun', '']];
const PROJ = [['F', 'Driver dispatch app', '#29275F', 68, 'On track'], ['K', 'Offline lessons', '#B0131B', 91, 'On track'], ['S', 'AI fault alerts', '#0E5A8A', 45, 'At risk'], ['S', 'Clinic dashboard', '#0D7A50', 22, 'On track'], ['K', 'Support assistant v2', '#B4462F', 60, 'Waiting']];
const TABS = [['today', 'Today', 'home'], ['inbox', 'Inbox', 'inbox'], ['lead', 'Leads', 'target'], ['more', 'More', 'more']];
class SampleMobileAdmin extends DCLogic {
  constructor(p) { super(p); this.state = { tab: 'today', done: [], sent: false }; }
  renderVals() {
    const s = this.state, set = (o) => () => this.setState(o), tab = s.tab;
    const vals = [52, 60, 48, 66, 58, 74, 70, 62, 80, 86, 78, 100];
    const needs = NEEDS.map((n, i) => ({ i, n })).filter(x => !s.done.includes(x.i));
    const st = { 'On track': ['#2A2942', '#B4B3CE', '#3FD08B'], 'At risk': ['#4A1E14', '#F5A08C', '#E8664A'], 'Waiting': ['#4A1013', '#ED5D64', '#EF3B42'] };
    return {
      ic: IC, title: { today: 'Today', inbox: 'Inbox', lead: 'Lead', more: 'More' }[tab], showBack: tab === 'lead', back: set({ tab: 'inbox' }),
      isToday: tab === 'today', isInbox: tab === 'inbox', isLead: tab === 'lead', isMore: tab === 'more',
      bars: vals.map((v, i) => ({ x: i * 25 + 2, y: 64 - v * 0.6, h: v * 0.6, c: i === 11 ? '#EF3B42' : 'rgba(180,179,206,.45)' })),
      kpis: [['Active', '7', '2 start Jan', '#B4B3CE'], ['Leads', '18', '+6 from AI', '#B4B3CE'], ['Unpaid', '515k', '1 late', '#F5A08C']].map(([l, v, d, c]) => ({ l, v, d, c })),
      needCount: needs.length, allDone: needs.length === 0,
      needs: needs.map(({ i, n }) => ({ t: n[0], d: n[1], a: n[2], i: IC[n[3]] || IC.check, bg: n[4], c: n[5], done: () => this.setState({ done: [...s.done, i] }), open: set({ tab: n[6] }) })),
      projects: PROJ.map(([l, t, bg, w, s2]) => ({ l, t, bg, w: w + '%', s: s2, sbg: st[s2][0], sc: st[s2][1], bar: st[s2][2] })),
      items: ITEMS.map(it => ({ t: it[0], d: it[1], i: IC[it[2]] || IC.check, bg: it[3], c: it[4], time: it[5], open: it[6] ? set({ tab: it[6] }) : set({}) })),
      sent: s.sent, notSent: !s.sent, send: set({ sent: true }),
      desk: ['Pipeline board', 'Invoices and cash', 'Showcases editor', 'Reviews moderation', 'Site content'],
      tabs: TABS.map(([k, t, i]) => ({ t, i: IC[i] || IC.check, cls: tab === k ? 'on' : '', cur: tab === k ? 'page' : 'false', go: set({ tab: k }), badge: k === 'inbox', n: 6 }))
    };
  }
}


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

// ---- phone studio on real data: written by tools/make-mobile-admin-live.py
const MX = {
  METHOD: { bankily: 'Bankily', masrvi: 'Masrvi', sedad: 'Sedad', transfer: 'Bank transfer' },
  LEAD_ST: { new: 'New lead', contacted: 'Contacted', call_booked: 'Call booked', plan_sent: 'Plan sent', won: 'Won', lost: 'Lost' },
  REQ_K: { feature: 'New feature', change: 'Change', bug: 'Bug', project: 'New project' },
  TILE: ['#29275F', '#0E5A8A', '#B01D22', '#6B3FA0', '#B4462F', '#0D7A50'],
  K: { lead: ['spark', '#3A1012', '#ED5D64'], receipt: ['receipt', '#1E2A4D', '#A9C4F5'], late: ['flag', '#4A1E14', '#F5A08C'], review: ['star', '#4A1013', '#ED5D64'], msg: ['msg', '#2A2550', '#C9C8E4'], request: ['plus', '#1E3A4D', '#A8D2E9'] },
  ERR: { net: 'Something went wrong. Check your connection and try again.', state: 'This was already handled. The page now shows the latest state.', note: 'Write at least a few words (5 characters or more).' },
};
const mHash = (s) => { let h = 0; for (const c of String(s || '')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const mTile = (n) => MX.TILE[mHash(n) % MX.TILE.length];
const mIni = (n) => String(n || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase() || '?';
const MDAY = 864e5;

class Component extends SampleMobileAdmin {
  constructor(p) {
    super(p);
    this.state = { ...this.state, tab: 'today', sel: '', searchOn: false, q: '', busy: '', err: '', errK: '', drafts: {}, sentK: {}, editing: false };
  }
  get d() { return this.props.data || { me: { name: '', first: '' }, projects: [], invoices: [], leads: [], reviews: [], threads: [], requests: [], stats: { months: [] }, now: new Date().toISOString() }; }
  get act() { return this.props.act || {}; }
  get L() { return this.props.lang || 'fr'; }
  tx(s) { const T = this.props.T; return T ? T(s) : s; }
  tf(s, o) { return String(this.tx(s)).replace(/\{(\w+)\}/g, (_, k) => (o && o[k] != null ? o[k] : '')); }
  loc() { return this.L === 'ar' ? 'ar-u-nu-latn' : this.L === 'fr' ? 'fr-FR' : 'en-GB'; }
  money(n) { return Math.round(Number(n) || 0).toLocaleString('en-US'); }
  kMoney(n) { n = Number(n) || 0; return n >= 1e6 ? (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M' : n >= 1000 ? Math.round(n / 1000) + 'k' : String(n); }
  date(iso, o) { return iso ? new Intl.DateTimeFormat(this.loc(), o || { day: 'numeric', month: 'short' }).format(new Date(iso)) : ''; }
  when(iso) { if (!iso) return ''; const d = new Date(iso), now = new Date(this.d.now); return d.toDateString() === now.toDateString() ? this.date(iso, { hour: '2-digit', minute: '2-digit' }) : now - d < 6 * MDAY ? this.date(iso, { weekday: 'short' }) : this.date(iso); }
  days(a, b) { return Math.round((new Date(b) - new Date(a)) / MDAY); }
  async run(key, fn) {
    this.setState({ busy: key, err: '', errK: '', errF: '', errI: '' });
    try {
      const r = await fn();
      if (r && r.ok === false) { const e = new Error(r.error || 'net'); e.field = r.field; e.issue = r.issue; throw e; }
      this.setState({ busy: '' });
      if (this.act.refresh) this.act.refresh();
      return r || { ok: true };
    } catch (e) {
      const m = e && e.message;
      this.setState({ busy: '', err: MX.ERR[m] || CODE_ERR[m] ? m : 'net', errK: key, errF: (e && e.field) || '', errI: (e && e.issue) || '' });
      if ((m === 'state' || m === 'gone') && this.act.refresh) this.act.refresh();
      return null;
    }
  }
  errText() { const s = this.state, own = s.err !== 'invalid' && MX.ERR[s.err]; return this.tx(own || formErrText(s.err, s.errF, s.errI) || MX.ERR.net);
  }

  items() {
    const d = this.d, out = [], tf = (a, b) => this.tf(a, b), tx = (a) => this.tx(a);
    (d.leads || []).filter((l) => l.status !== 'lost' && l.status !== 'won').forEach((l) => out.push({ key: 'lead:' + l.id, kind: 'lead', at: l.replies.length ? l.replies[l.replies.length - 1].at : l.at, t: tf('New lead: {b}', { b: l.business }), sub: tf('Fit {f} · {s}', { f: l.fit, s: tx(MX.LEAD_ST[l.status]) }), needs: l.status === 'new' && !l.replies.length, l }));
    (d.invoices || []).filter((i) => i.st === 'receipt' && i.receipt).forEach((i) => out.push({ key: 'rcpt:' + i.id, kind: 'receipt', at: i.receipt.at, t: tf('Receipt from {c}', { c: i.client }), sub: tf('{m} · {a} MRU · {n}', { m: tx(MX.METHOD[i.receipt.method] || i.receipt.method), a: this.money(i.amount - (i.paidPart || 0)), n: i.number }), needs: true, i }));
    (d.invoices || []).filter((i) => i.st === 'late').forEach((i) => out.push({ key: 'late:' + i.id, kind: 'late', at: i.remindedAt || i.dueOn, t: tf(this.days(i.dueOn, d.now) === 1 ? '{n} is {d} day late' : '{n} is {d} days late', { n: i.number, d: this.days(i.dueOn, d.now) }), sub: tf('{c} · {a} MRU', { c: i.client, a: this.money(i.amount) }), needs: !i.remindedAt, i }));
    (d.reviews || []).filter((r) => r.status === 'pending').forEach((r) => out.push({ key: 'review:' + r.id, kind: 'review', at: r.at, t: tf('Review from {n}', { n: r.name }), sub: '★'.repeat(r.stars) + ' · ' + r.project, needs: true, r }));
    (d.threads || []).filter((t) => t.needsReply).forEach((t) => out.push({ key: 'thread:' + t.id, kind: 'msg', at: t.lastAt, t: tf('{n} wrote to you', { n: t.from }), sub: t.subject, needs: true, th: t }));
    (d.requests || []).filter((r) => r.status === 'new').forEach((r) => out.push({ key: 'req:' + r.id, kind: 'request', at: r.at, t: tf('{n} sent a request', { n: r.by }), sub: tx(MX.REQ_K[r.kind] || r.kind) + ' · ' + (r.project || r.client), needs: true, r }));
    return out.sort((a, b) => String(b.at).localeCompare(String(a.at)));
  }
  draftFor(x) {
    if (!x) return '';
    if (this.state.drafts[x.key] !== undefined) return this.state.drafts[x.key];
    const me = this.d.me.first || this.d.me.name;
    if (x.kind === 'lead') {
      const l = x.l, f = l.name.split(' ')[0], sim = l.similar;
      if (l.replyIn === 'fr') return `Bonjour ${f}, merci pour votre message sur ${l.business}. ` + (sim ? `Nous avons construit quelque chose de proche pour ${sim.client}. ` : '') + `Pouvons-nous en parler 30 minutes cette semaine ? Je vous propose jeudi à 11 h. ${me}, BJB`;
      if (l.replyIn === 'ar') return `مرحبًا ${f}، شكرًا على رسالتك بخصوص ${l.business}. ` + (sim ? `أنجزنا مشروعًا قريبًا لـ ${sim.client}. ` : '') + `هل يمكننا الحديث 30 دقيقة هذا الأسبوع؟ أقترح الخميس الساعة 11. ${me}، BJB`;
      return `Hello ${f}, thank you for telling us about ${l.business}. ` + (sim ? `We built something close for ${sim.client}. ` : '') + `Could we talk for 30 minutes this week? I suggest Thursday at 11:00. ${me}, BJB`;
    }
    if (x.kind === 'late') return this.tf('Hi {f}, a quick note that invoice {n} for {t} was due on {d}. If it is already on its way, please ignore this. If anything is holding it up, tell me and we will find a way. Thank you, {me}', { f: x.i.payer ? x.i.payer.split(' ')[0] : x.i.client, n: x.i.number, t: x.i.title, d: this.date(x.i.dueOn, { day: 'numeric', month: 'long' }), me });
    if (x.kind === 'msg') return this.tf('Hi {f}, thank you. {me}', { f: String(x.th.from).split(' ')[0], me });
    if (x.kind === 'request') return this.tf('Hi {f}, thank you for the request. We are looking at it and will send you a scope and a quote within two working days. {me}', { f: String(x.r.by).split(' ')[0], me });
    return '';
  }
  /** The main action of an item: returns the server call, or null when there is none. */
  action(x) {
    if (!x) return null;
    const body = String(this.draftFor(x) || '').trim();
    if (x.kind === 'lead') return () => this.act.replyLead({ leadId: x.l.id, body });
    if (x.kind === 'msg') return () => this.act.replyThread({ threadId: x.th.id, body });
    if (x.kind === 'request') return () => this.act.replyRequest({ requestId: x.r.id, body });
    if (x.kind === 'late') return () => this.act.remind({ invoiceId: x.i.id, body });
    if (x.kind === 'receipt') return () => this.act.confirmReceipt({ invoiceId: x.i.id });
    if (x.kind === 'review' && x.r.publicOk) return () => this.act.setReview({ reviewId: x.r.id, status: 'published' });
    return null;
  }
  async doAct(x, errKey) {
    const fn = this.action(x);
    if (!fn) return;
    const needsText = ['lead', 'msg', 'request', 'late'].includes(x.kind);
    if (needsText && String(this.draftFor(x) || '').trim().length < 5) { this.setState({ err: 'note', errK: errKey }); return; }
    const r = await this.run(errKey + x.key, fn);
    if (r) this.setState((s) => ({ sentK: { ...s.sentK, [x.key]: x.kind }, editing: false }));
    else this.setState((s) => ({ errK: errKey }));
  }
  open(x) { this.setState({ tab: 'lead', sel: x.key, editing: false, err: '', errK: '' }); window.scrollTo(0, 0); }
  async signOut() { try { if (this.props.authClient) await this.props.authClient.signOut(); } catch (e) {} window.location.assign('/' + this.L + '/sign-in/team'); }

  renderVals() {
    const base = super.renderVals();
    const s = this.state, d = this.d, tx = (a) => this.tx(a), tf = (a, b) => this.tf(a, b), set = (o) => () => this.setState(o);
    const all = this.items(), live = all.filter((x) => !s.sentK[x.key]);
    const q = s.q.trim().toLowerCase();
    const shown = live.filter((x) => !q || (x.t + ' ' + x.sub).toLowerCase().includes(q));
    const needs = live.filter((x) => x.needs);
    const x = all.find((it) => it.key === s.sel) || live.find((it) => it.kind === 'lead' && it.needs) || live.find((it) => it.kind === 'lead') || null;
    const now = new Date(d.now), m = 11; // stats.months: the last 12 months, this one last
    const months = (d.stats && d.stats.months && d.stats.months.length) ? d.stats.months : Array.from({ length: 12 }, () => ({ inv: 0, paid: 0 }));
    const mmax = Math.max(1, ...months.map((mo) => mo.inv));
    const thisM = months[m].inv, prevM = m ? months[m - 1].inv : 0, delta = prevM ? Math.round(((thisM - prevM) / prevM) * 100) : null;
    const inv = d.invoices || [], open = inv.filter((i) => ['due', 'late', 'receipt', 'rejected'].includes(i.st)), late = inv.filter((i) => i.st === 'late');
    const active = (d.projects || []).filter((p) => p.active);
    const HL = { ok: 'On track', risk: 'At risk', wait: 'Waiting' };
    const st = { 'On track': ['#2A2942', '#B4B3CE', '#3FD08B'], 'At risk': ['#4A1E14', '#F5A08C', '#E8664A'], 'Waiting': ['#4A1013', '#ED5D64', '#EF3B42'] };
    const ACT = { lead: 'Reply', receipt: 'Confirm', late: 'Remind', review: 'Approve', msg: 'Answer', request: 'Answer' };
    const k = (it) => MX.K[it.kind] || MX.K.msg;
    const busyK = (key) => s.busy === key;

    // the item on its own
    const sent = x ? s.sentK[x.key] : '';
    const draft = this.draftFor(x);
    const it1 = !x ? { t: '', sub: '', ini: '', bg: '#2A2550', c: '#C9C8E4', isLead: false, notLead: false, hasDraft: false, hasImg: false } : (() => {
      const kk = k(x), b = { t: x.t, sub: x.sub, bg: kk[1], c: kk[2], isLead: x.kind === 'lead', notLead: x.kind !== 'lead', hasDraft: ['lead', 'msg', 'request', 'late'].includes(x.kind), hasImg: false, img: '', imgAlt: '', draftH: tx(x.kind === 'late' ? 'Reminder, you can edit it' : 'Suggested reply, you can edit it') };
      if (x.kind === 'lead') { const l = x.l; return { ...b, t: l.business, ini: mIni(l.business), sub: tf('{s} · {n} · {r}', { s: tx(MX.LEAD_ST[l.status]), n: l.name, r: l.ref }), fit: String(l.fit), dash: ((l.fit / 100) * 182.2).toFixed(1), fitL: tf('Fit score {f} out of 100', { f: l.fit }), sum: l.idea }; }
      if (x.kind === 'receipt') { const i = x.i, r = i.receipt; return { ...b, ini: mIni(i.client), body: tf('{p} uploaded a {m} receipt for {n}. Check that it shows {a} MRU and the reference {n}, then confirm.', { p: i.payerFull || i.payer || i.client, m: tx(MX.METHOD[r.method] || r.method), n: i.number, a: this.money(i.amount - (i.paidPart || 0)) }), hasImg: !!(r.img && r.url), img: r.url, imgAlt: r.name }; }
      if (x.kind === 'late') { const i = x.i; return { ...b, ini: mIni(i.client), body: tf('{n} for {t} was due on {d}.', { n: i.number, t: i.title, d: this.date(i.dueOn, { day: 'numeric', month: 'long' }) }) }; }
      if (x.kind === 'review') { const r = x.r; return { ...b, ini: mIni(r.name), body: '“' + (r.text || tx('No written comment, stars only.')) + '”\n' + (r.publicOk ? tx('They agreed to show their name.') : tx('They asked to keep it for the team.')) }; }
      if (x.kind === 'msg') { const t = x.th; return { ...b, ini: mIni(t.from), sub: t.client + ' · ' + t.subject, body: t.prev }; }
      const r = x.r; return { ...b, ini: mIni(r.by), body: r.description + (r.budget ? '\n' + tf('Budget: {a} MRU', { a: this.money(r.budget) }) : '') };
    })();
    const sendL = !x ? '' : tx({ lead: x.l && x.l.reach === 2 && x.l.email ? 'Send by email' : 'Send on WhatsApp', receipt: 'Confirm payment', late: 'Send reminder', review: 'Approve', msg: 'Send', request: 'Send' }[x.kind]);
    const sentT = !sent ? '' : tx({ lead: 'Reply sent. The lead moves to Contacted.', receipt: 'Payment confirmed. The client sees it as paid.', late: 'Reminder sent. It shows in their client space with a pay button.', review: 'Approved. It shows on the site.', msg: 'Reply sent. It shows in their client space.', request: 'Answered. Your reply is a new topic in their inbox.' }[sent]);

    return {
      ...base,
      title: tx({ today: 'Today', inbox: 'Inbox', lead: x ? ({ lead: 'Lead', receipt: 'Receipt', late: 'Late invoice', review: 'Review', msg: 'Message', request: 'Request' }[x.kind]) : 'Leads', more: 'More' }[s.tab]),
      showBack: s.tab === 'lead' && !!s.sel, back: set({ tab: 'inbox', sel: '' }),
      isToday: s.tab === 'today', isInbox: s.tab === 'inbox', isLead: s.tab === 'lead', isMore: s.tab === 'more',
      searchOn: s.searchOn, q: s.q, onQ: (e) => this.setState({ q: e.target.value, tab: 'inbox' }),
      toggleSearch: () => { this.setState({ searchOn: !s.searchOn, tab: 'inbox', q: s.searchOn ? '' : s.q }); if (!s.searchOn) setTimeout(() => { const el = [...document.querySelectorAll('[id$="m-q"]')].find((y) => y.offsetParent); if (el) el.focus(); }, 50); },
      hero: { lbl: tf('Invoiced in {m}', { m: this.date(d.now, { month: 'long' }) }), total: this.money(thisM), delta: delta === null ? tx('First month with invoices') : tf('{s}{d}% vs last month', { s: delta > 0 ? '+' : '', d: delta }), dc: delta !== null && delta < 0 ? '#F5A08C' : '#B4B3CE' },
      bars: months.map((mo, i) => { const h = (mo.inv / mmax) * 60; return { x: i * 25 + 2, y: 64 - h, h, c: i === m ? '#EF3B42' : 'rgba(201,200,228,.45)' }; }),
      kpis: [[tx('Active'), String(active.length), tf('{n} at risk', { n: active.filter((p) => p.health === 'risk').length }), '#C9C8E4'], [tx('Leads'), String((d.stats && d.stats.leads30) || 0), tx('last 30 days'), '#C9C8E4'], [tx('Unpaid'), this.kMoney(open.reduce((a, i) => a + i.amount - (i.paidPart || 0), 0)), late.length ? tf('{n} late', { n: late.length }) : tx('Nothing late'), late.length ? '#F5A08C' : '#B4B3CE']].map(([l, v, dd, c]) => ({ l, v, d: dd, c })),
      needCount: needs.length, allDone: needs.length === 0,
      needs: needs.slice(0, 6).map((it) => { const kk = k(it); return { t: it.t, d: it.sub, a: tx(ACT[it.kind]), i: IC[kk[0]] || IC.check, bg: kk[1], c: kk[2], busy: busyK('n' + it.key), done: () => (['lead', 'msg', 'request'].includes(it.kind) || (it.kind === 'review' && !it.r.publicOk) ? this.open(it) : this.doAct(it, 'n')), open: () => this.open(it) }; }),
      errToday: s.errK === 'n' && !!s.err, errT: this.errText(),
      noPrj: !active.length,
      projects: active.slice(0, 5).map((p) => { const h = HL[p.health] || 'On track'; return { l: mIni(p.client).slice(0, 1), t: p.title, bg: mTile(p.client), w: p.pct + '%', s: tx(h), sbg: st[h][0], sc: st[h][1], bar: st[h][2] }; }),
      noItems: !shown.length, noItemsT: tx(q ? 'Nothing matches your search.' : 'All caught up. New leads, receipts and messages land here.'),
      items: shown.map((it) => { const kk = k(it); return { t: it.t, d: it.sub, i: IC[kk[0]] || IC.check, bg: kk[1], c: kk[2], time: this.when(it.at), open: () => this.open(it) }; }),
      it1, noIt1: !x, noIt1T: tx('No lead waiting. New briefs from the site show here.'),
      draft, editing: s.editing, notEditing: !s.editing,
      onDraft: (e) => { const key = x && x.key, val = e.target.value; if (key) this.setState((s2) => ({ drafts: { ...s2.drafts, [key]: val } })); },
      toggleEdit: () => { this.setState({ editing: !s.editing }); if (!s.editing) setTimeout(() => { const el = document.getElementById('m-reply'); if (el) el.focus(); }, 50); },
      editL: tx(s.editing ? 'Done' : 'Edit reply'), sendL, send: () => x && this.doAct(x, 'it'), busyIt: !!x && busyK('it' + x.key),
      sent: !!sent, notSent: !sent, sentT, showBar: s.tab === 'lead' && !!x && !sent && !!this.action(x), errIt: s.errK === 'it' && !!s.err,
      desk: [['Pipeline board', 'pipeline'], ['Invoices and cash', 'invoices'], ['Showcases editor', 'showcases'], ['Reviews moderation', 'reviews'], ['Site content', 'site']].map(([t, v]) => ({ t: tx(t), href: '/' + this.L + '/admin?view=' + v })),
      meName: d.me.name, signOut: () => this.signOut(),
      tabs: [['today', 'Today', 'home'], ['inbox', 'Inbox', 'inbox'], ['lead', 'Leads', 'spark'], ['more', 'More', 'more']].map(([kk, t, i]) => ({ t: tx(t), i: IC[i] || IC.check, cls: s.tab === kk ? 'on' : '', cur: s.tab === kk ? 'page' : 'false', go: () => this.setState({ tab: kk, sel: kk === 'lead' ? '' : s.sel, editing: false }), badge: kk === 'inbox' && needs.length > 0, n: needs.length })),
    };
  }
}
const CSS = ".app{margin:0;background:#E7E7EB}.app *{box-sizing:border-box}.app .m{font-family:'Instrument Sans Variable','Tajawal',system-ui,sans-serif;color:#14132E;background:#EFEFF4;-webkit-font-smoothing:antialiased;font-size:16px;max-width:430px;margin:0 auto;min-height:100vh;position:relative;overflow-x:clip}.app .m[dir=rtl]{font-family:'Tajawal','Instrument Sans Variable',sans-serif}.app .d{font-family:'Archivo Variable','Tajawal',sans-serif;font-stretch:112%;font-weight:760;letter-spacing:-0.025em}.app .m[dir=rtl] .d{font-family:'Tajawal','Tajawal',sans-serif;font-stretch:100%;font-weight:700;letter-spacing:0}.app a{color:#29275F;text-decoration:none}.app button,.app input,.app textarea,.app select{font-family:inherit;color:inherit}.app :focus-visible{outline:3px solid #EF3B42;outline-offset:2px}.app svg.i{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}.app .row{display:flex;align-items:center}.app .noscroll{scrollbar-width:none}.app .noscroll::-webkit-scrollbar{display:none}.app .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:999px;font-size:15.5px;font-weight:600;border:1px solid transparent;cursor:pointer;text-decoration:none}.app .bp{background:#29275F;color:#FFFFFF}.app .bo{background:#FFFFFF;color:#14132E;border-color:#D3D3DF}.app .bg{background:#CA2228;color:#FFFFFF}.app .box{margin:8px 8px 0;border-radius:28px;background:#FFFFFF;padding:36px 20px}.app .tag{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:999px;font-size:12.5px;font-weight:600;white-space:nowrap}.app .ib{width:44px;height:44px;border-radius:999px;border:none;display:grid;place-items:center;cursor:pointer;background:transparent;color:inherit}.app .sheet{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:430px;z-index:60;background:#FFFFFF;border-radius:28px 28px 0 0;box-shadow:0 -20px 60px -20px rgba(20,19,46,.4);animation:shup .35s cubic-bezier(.2,.8,.2,1)}.app .scrim{position:fixed;inset:0;z-index:55;background:rgba(20,19,46,.45)}@keyframes shup{from{transform:translate(-50%,40px);opacity:0}}@media (prefers-reduced-motion:reduce){.app *{animation:none !important;transition:none !important}}.app{max-width:430px;margin:0 auto;min-height:100vh;background:#15143A;color:#EEEEF4;position:relative;padding-bottom:96px;font-family:'Instrument Sans Variable',system-ui,sans-serif}.app .card{border-radius:22px;background:#121120;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)}.app .mut{color:#9E9DB0}.app .tabbar{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:430px;z-index:40;background:rgba(14,13,21,.94);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 -1px 0 rgba(255,255,255,.08);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:6px 6px 18px}.app .tb{min-height:54px;border:none;background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:11.5px;font-weight:600;cursor:pointer;color:#908FA3;position:relative}.app .tb.on{color:#F06A70}.app .act{min-height:44px;padding:0 14px;border-radius:999px;border:none;font-size:13.5px;font-weight:700;cursor:pointer}.app .mq:focus{outline:none;border-color:rgba(255,255,255,.5)!important;box-shadow:0 0 0 4px rgba(255,255,255,.1)}.app .mq::-webkit-search-cancel-button{display:none}.app .mq::placeholder{color:rgba(255,255,255,.5)}\n";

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
<div className="app">{" "}<header className="row" style={{"position": "sticky", "top": "0", "zIndex": "30", "height": "60px", "padding": "0 12px 0 16px", "gap": "10px", "background": "rgba(21,20,58,.92)", "backdropFilter": "blur(14px)", "WebkitBackdropFilter": "blur(14px)"}}>{" "}{v.showBack ? <><button className="ib" onClick={v.back} aria-label={T("Back")} style={{"marginInlineStart": "-8px"}}><svg className="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg></button></> : null}{" "}<span style={{"display": "flex", "flexDirection": "column", "flex": "1"}}><h1 className="d" style={{"margin": "0", "fontSize": "21px"}}>{T(v.title)}</h1><span className="mut" style={{"fontSize": "12px"}}>{T("BJB Studio \u00b7 Admin")}</span></span>{" "}<button className="ib" aria-label={T("Search")} onClick={v.toggleSearch} aria-expanded={v.searchOn}><svg className="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.search}></path></svg></button>{" "}</header>{" "}{v.searchOn ? <><div style={{"padding": "0 12px 10px"}}><input id="m-m-q" className="mq" type="search" autoComplete="off" value={v.q} onChange={v.onQ} placeholder={T("Search clients, leads, invoices")} aria-label={T("Search")} style={{"width": "100%", "height": "46px", "borderRadius": "14px", "border": "1px solid rgba(255,255,255,.14)", "background": "rgba(255,255,255,.06)", "color": "#FFFFFF", "padding": "0 14px", "fontSize": "15px"}} /></div></> : null}{" "}{v.isToday ? <>{" "}<div style={{"padding": "0 12px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>{" "}<div className="card" style={{"padding": "18px", "background": "linear-gradient(160deg,#26244A 0%,#121123 100%)", "position": "relative", "overflow": "hidden"}}>{" "}<svg width="100%" height="100%" aria-hidden="true" style={{"position": "absolute", "inset": "0"}}><defs><pattern id="m-mlat" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 4 40 22 22 40 4 22Z" fill="none" stroke="#FFFFFF" strokeOpacity=".08"></path></pattern></defs><rect width="100%" height="100%" fill="url(#m-mlat)"></rect></svg>{" "}<div style={{"position": "relative"}}><span className="tag" style={{"background": "rgba(239,59,66,.18)", "color": "#F06A70"}}>{T(v.hero?.lbl)}</span>{" "}<b className="d" style={{"display": "block", "fontSize": "38px", "marginTop": "10px"}}>{T(v.hero?.total)}{T(" ")}<span style={{"fontSize": "16px"}}>{T("MRU")}</span></b>{" "}<span style={{"fontSize": "13px", "color": v.hero?.dc}}>{T(v.hero?.delta)}</span>{" "}<svg width="100%" height="64" viewBox="0 0 300 64" preserveAspectRatio="none" aria-hidden="true" style={{"display": "block", "marginTop": "12px"}}>{(v.bars || []).map((b, b__i) => <React.Fragment key={b__i}><rect x={b?.x} y={b?.y} width="16" height={b?.h} rx="4" fill={b?.c}></rect></React.Fragment>)}</svg></div>{" "}</div>{" "}<div style={{"display": "grid", "gridTemplateColumns": "repeat(3, minmax(0, 1fr))", "gap": "8px"}}>{(v.kpis || []).map((k, k__i) => <React.Fragment key={k__i}><div className="card" style={{"padding": "12px"}}><span className="mut" style={{"fontSize": "11.5px"}}>{T(k?.l)}</span><b className="d" style={{"display": "block", "fontSize": "24px"}}>{T(k?.v)}</b><span style={{"fontSize": "11.5px", "color": k?.c}}>{T(k?.d)}</span></div></React.Fragment>)}</div>{" "}<div className="row" style={{"justifyContent": "space-between", "padding": "6px 4px 0"}}><b style={{"fontSize": "16px"}}>{T("Needs you today")}</b><span style={{"minWidth": "26px", "height": "26px", "borderRadius": "999px", "background": "#CA2228", "color": "#FFFFFF", "display": "grid", "placeItems": "center", "fontSize": "13px", "fontWeight": "800"}}>{T(v.needCount)}</span></div>{" "}{v.allDone ? <><div className="card row" role="status" style={{"padding": "16px", "gap": "10px", "color": "#B4B3CE", "fontSize": "14.5px"}}><svg className="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.check}></path></svg>{T("Nothing waiting. Good work.")}</div></> : null}{" "}{v.errToday ? <><div className="card" role="alert" style={{"padding": "12px 14px", "color": "#FFB4AE", "fontSize": "13.5px"}}>{T(v.errT)}</div></> : null}{" "}{(v.needs || []).map((n, n__i) => <React.Fragment key={n__i}><div className="card" style={{"padding": "14px", "display": "flex", "flexDirection": "column", "gap": "10px"}}><div className="row" style={{"gap": "12px", "alignItems": "flex-start"}}><span style={{"width": "40px", "height": "40px", "borderRadius": "12px", "background": n?.bg, "color": n?.c, "display": "grid", "placeItems": "center", "flex": "none"}}><svg className="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={n?.i}></path></svg></span><span style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "2px"}}><b style={{"fontSize": "14.5px"}}>{T(n?.t)}</b><span className="mut" style={{"fontSize": "12.5px"}}>{T(n?.d)}</span></span></div><div className="row" style={{"gap": "8px"}}><button className="act" onClick={n?.done} disabled={n?.busy} aria-busy={n?.busy} style={{"flex": "1", "background": "#CA2228", "color": "#FFFFFF"}}>{T(n?.a)}</button><button className="act" onClick={n?.open} style={{"background": "rgba(255,255,255,.08)", "color": "#EEEEF4"}}>{T("Open")}</button></div></div></React.Fragment>)}{" "}<b style={{"fontSize": "16px", "padding": "6px 4px 0"}}>{T("Active projects")}</b>{" "}{v.noPrj ? <><div className="card" style={{"padding": "14px", "fontSize": "14px"}} className="mut">{T("No active project yet.")}</div></> : null}{" "}<div className="card" style={{"overflow": "hidden"}}>{(v.projects || []).map((p, p__i) => <React.Fragment key={p__i}><div className="row" style={{"gap": "12px", "padding": "12px 14px", "borderBottom": "1px solid rgba(255,255,255,.06)"}}><span style={{"width": "34px", "height": "34px", "borderRadius": "10px", "background": p?.bg, "color": "#FFFFFF", "display": "grid", "placeItems": "center", "fontWeight": "800", "fontSize": "13px", "flex": "none"}}>{T(p?.l)}</span><span style={{"flex": "1", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "5px"}}><span className="row" style={{"justifyContent": "space-between", "gap": "8px"}}><b style={{"fontSize": "14px"}}>{T(p?.t)}</b><span className="tag" style={{"background": p?.sbg, "color": p?.sc}}>{T(p?.s)}</span></span><span style={{"height": "6px", "borderRadius": "6px", "background": "rgba(255,255,255,.08)", "overflow": "hidden"}}><span style={{"display": "block", "height": "100%", "width": p?.w, "background": p?.bar, "borderRadius": "6px"}}></span></span></span></div></React.Fragment>)}</div>{" "}<p className="mut" style={{"margin": "0", "fontSize": "12px", "textAlign": "center"}}>{T("Pipeline board and the editors stay on desktop.")}</p>{" "}</div>{" "}</> : null}{" "}{v.isInbox ? <>{" "}<div style={{"padding": "0 12px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>{" "}{v.noItems ? <><div className="card" role="status" style={{"padding": "16px", "fontSize": "14.5px", "color": "#C9C8E4"}}>{T(v.noItemsT)}</div></> : null}{" "}{(v.items || []).map((it, it__i) => <React.Fragment key={it__i}><button onClick={it?.open} className="card row" style={{"width": "100%", "border": "none", "padding": "14px", "gap": "12px", "textAlign": "start", "cursor": "pointer", "color": "#EEEEF4", "alignItems": "flex-start"}}><span style={{"width": "40px", "height": "40px", "borderRadius": "12px", "background": it?.bg, "color": it?.c, "display": "grid", "placeItems": "center", "flex": "none"}}><svg className="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={it?.i}></path></svg></span><span style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "3px"}}><span className="row" style={{"gap": "6px"}}><b style={{"flex": "1", "fontSize": "14.5px"}}>{T(it?.t)}</b><span className="mut" style={{"fontSize": "12px"}}>{T(it?.time)}</span></span><span className="mut" style={{"fontSize": "13px", "lineHeight": "1.4"}}>{T(it?.d)}</span></span></button></React.Fragment>)}{" "}</div>{" "}</> : null}{" "}{v.isLead ? <>{" "}<div style={{"padding": "0 12px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>{" "}<div className="card" style={{"padding": "18px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>{" "}<div className="row" style={{"gap": "12px"}}><span style={{"width": "48px", "height": "48px", "borderRadius": "14px", "background": v.it1?.bg, "color": v.it1?.c, "display": "grid", "placeItems": "center", "fontWeight": "800", "flex": "none"}}>{T(v.it1?.ini)}</span><span style={{"flex": "1", "minWidth": "0", "display": "flex", "flexDirection": "column"}}><b style={{"fontSize": "16px", "overflowWrap": "anywhere"}}>{T(v.it1?.t)}</b><span className="mut" style={{"fontSize": "12.5px"}}>{T(v.it1?.sub)}</span></span></div>{" "}{v.noIt1 ? <><span className="mut" style={{"fontSize": "14px"}}>{T(v.noIt1T)}</span></> : null}{" "}{v.it1?.isLead ? <><div className="row" style={{"gap": "12px"}}><svg width="70" height="70" viewBox="0 0 70 70" role="img" aria-label={T(v.it1?.fitL)} style={{"flex": "none"}}><circle cx="35" cy="35" r="29" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="7"></circle><circle cx="35" cy="35" r="29" fill="none" stroke="#3FD08B" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${v.it1?.dash ?? ''} 182.2`} transform="rotate(-90 35 35)"></circle><text x="35" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="Archivo Variable,sans-serif">{T(v.it1?.fit)}</text></svg><span style={{"flex": "1", "fontSize": "13.5px", "lineHeight": "1.5"}} className="mut">{T(v.it1?.sum)}</span></div></> : null}{" "}{v.it1?.notLead ? <><span style={{"fontSize": "14.5px", "lineHeight": "1.55", "whiteSpace": "pre-line", "overflowWrap": "anywhere"}}>{T(v.it1?.body)}</span></> : null}{" "}{v.it1?.hasImg ? <><L href={H(v.it1?.img, "m-")} target="_blank" rel="noopener"><img src={v.it1?.img} alt={T(v.it1?.imgAlt)} style={{"display": "block", "width": "100%", "maxHeight": "320px", "objectFit": "contain", "borderRadius": "14px", "background": "rgba(255,255,255,.05)"}} /></L></> : null}{" "}{v.it1?.hasDraft ? <><div style={{"borderRadius": "16px", "background": "rgba(255,255,255,.05)", "padding": "14px", "display": "flex", "flexDirection": "column", "gap": "8px"}}><span className="row" style={{"gap": "6px", "color": "#F06A70", "fontSize": "12.5px", "fontWeight": "700"}}><svg className="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.spark}></path></svg>{T(v.it1?.draftH)}</span>{v.editing ? <><textarea id="m-m-reply" value={v.draft} onChange={v.onDraft} aria-label={T("Reply")} rows="6" style={{"width": "100%", "borderRadius": "12px", "border": "1px solid rgba(255,255,255,.16)", "background": "rgba(0,0,0,.2)", "color": "#FFFFFF", "padding": "10px 12px", "fontSize": "15px", "lineHeight": "1.5", "resize": "vertical"}} /></> : null}{v.notEditing ? <><span style={{"fontSize": "14px", "lineHeight": "1.55", "whiteSpace": "pre-line", "overflowWrap": "anywhere"}}>{T(v.draft)}</span></> : null}</div></> : null}{" "}</div>{" "}{v.sent ? <><div className="card row" role="status" style={{"padding": "14px", "gap": "10px", "color": "#B4B3CE", "fontSize": "14.5px", "fontWeight": "600"}}><svg className="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.check}></path></svg>{T(v.sentT)}</div></> : null}{" "}{v.errIt ? <><div className="card" role="alert" style={{"padding": "12px 14px", "color": "#FFB4AE", "fontSize": "13.5px"}}>{T(v.errT)}</div></> : null}{" "}<div style={{"height": "84px"}} aria-hidden="true"></div>{" "}</div>{" "}{v.showBar ? <><div style={{"position": "fixed", "left": "50%", "transform": "translateX(-50%)", "bottom": "78px", "width": "100%", "maxWidth": "430px", "zIndex": "35", "padding": "10px 12px", "display": "flex", "gap": "8px", "background": "linear-gradient(180deg,rgba(21,20,58,0) 0%,#15143A 30%)"}}>{v.it1?.hasDraft ? <><button className="act" onClick={v.toggleEdit} aria-expanded={v.editing} style={{"flex": "1", "minHeight": "52px", "background": "rgba(255,255,255,.1)", "color": "#EEEEF4"}}>{T(v.editL)}</button></> : null}<button className="act" onClick={v.send} disabled={v.busyIt} aria-busy={v.busyIt} style={{"flex": "1.4", "minHeight": "52px", "background": "#CA2228", "color": "#FFFFFF"}}>{T(v.sendL)}</button></div></> : null}{" "}</> : null}{" "}{v.isMore ? <>{" "}<div style={{"padding": "0 12px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>{(v.desk || []).map((dk, dk__i) => <React.Fragment key={dk__i}><L href={H(dk?.href, "m-")} className="card row" style={{"gap": "12px", "padding": "0 16px", "minHeight": "58px", "color": "#EEEEF4", "fontSize": "15px"}}><span style={{"flex": "1"}}>{T(dk?.t)}</span><span className="tag" style={{"background": "rgba(255,255,255,.08)", "color": "#CAC9D6"}}>{T("Desktop")}</span></L></React.Fragment>)}{" "}<p className="mut" style={{"margin": "4px 4px 0", "fontSize": "12.5px", "lineHeight": "1.5"}}>{T("These open on a computer or a tablet, where the studio has room for the boards and editors.")}</p>{" "}<button className="card row" onClick={v.signOut} style={{"width": "100%", "border": "none", "gap": "12px", "padding": "0 16px", "minHeight": "58px", "color": "#FFB4AE", "fontSize": "15px", "cursor": "pointer", "marginTop": "8px"}}><span style={{"flex": "1", "textAlign": "start"}}>{T("Sign out")}</span><span className="mut" style={{"fontSize": "12.5px"}}>{T(v.meName)}</span></button></div>{" "}</> : null}{" "}<nav className="tabbar" aria-label={T("Admin")}>{" "}{(v.tabs || []).map((tb, tb__i) => <React.Fragment key={tb__i}><button className={`tb ${tb?.cls ?? ''}`} onClick={tb?.go} aria-current={tb?.cur}><svg className="i" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d={tb?.i}></path></svg>{T(tb?.t)}{tb?.badge ? <><span style={{"position": "absolute", "top": "4px", "left": "calc(50% + 6px)", "minWidth": "18px", "height": "18px", "padding": "0 5px", "borderRadius": "9px", "background": "#CA2228", "color": "#FFFFFF", "fontSize": "11px", "fontWeight": "800", "display": "grid", "placeItems": "center"}}>{T(tb?.n)}</span></> : null}</button></React.Fragment>)}{" "}</nav>{" "}</div>
</>);
  }
}
