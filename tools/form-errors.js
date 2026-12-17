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
