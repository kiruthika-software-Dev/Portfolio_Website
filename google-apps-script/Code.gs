const SPREADSHEET_ID = 'REPLACE_WITH_SPREADSHEET_ID';
const SHEET_NAME = 'Contact messages';
const RATE_LIMIT_SECONDS = 60;

function doPost(event) {
  const parameters = event && event.parameter ? event.parameter : {};
  const requestId = String(parameters.requestId || '');

  if (!/^[a-f0-9-]{36}$/i.test(requestId)) {
    return createReply_('', false, 'Invalid submission.');
  }

  if (String(parameters.website || '').trim()) {
    return createReply_(requestId, true, '');
  }

  try {
    if (SPREADSHEET_ID === 'REPLACE_WITH_SPREADSHEET_ID') {
      throw new Error('Set the spreadsheet ID before deploying.');
    }

    const name = readText_(parameters.name, 100);
    const email = readText_(parameters.email, 160);
    const subject = readText_(parameters.subject, 160);
    const message = readText_(parameters.message, 3000);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Invalid email address.');
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const cache = CacheService.getScriptCache();
      const emailDigest = Utilities.computeDigest(
        Utilities.DigestAlgorithm.SHA_256,
        email.toLowerCase(),
        Utilities.Charset.UTF_8,
      );
      const rateLimitKey = `contact-${Utilities.base64EncodeWebSafe(emailDigest)}`;

      if (cache.get(rateLimitKey)) {
        throw new Error('Please wait before sending another message.');
      }

      const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
      let sheet = spreadsheet.getSheetByName(SHEET_NAME);
      if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);

      if (sheet.getLastRow() === 0) {
        sheet.appendRow(['Received at', 'Name', 'Email', 'Subject', 'Message']);
      }

      sheet.appendRow([
        new Date(),
        safeCell_(name),
        safeCell_(email),
        safeCell_(subject),
        safeCell_(message),
      ]);
      cache.put(rateLimitKey, '1', RATE_LIMIT_SECONDS);
    } finally {
      lock.releaseLock();
    }

    return createReply_(requestId, true, '');
  } catch (error) {
    console.error(error);
    return createReply_(
      requestId,
      false,
      'Could not save your message. Please try again or email me directly.',
    );
  }
}

function readText_(value, maxLength) {
  const text = String(value || '').trim();
  if (!text || text.length > maxLength) {
    throw new Error('A contact field is empty or too long.');
  }
  return text;
}

function safeCell_(value) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

function createReply_(requestId, ok, message) {
  const payload = JSON.stringify({
    type: 'contact-sheet-result',
    requestId: requestId,
    ok: ok,
    message: message,
  }).replace(/</g, '\\u003c');
  const html = `<script>window.parent.postMessage(${payload}, '*');</script>`;

  return HtmlService.createHtmlOutput(html)
    .setTitle('Contact form status')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
