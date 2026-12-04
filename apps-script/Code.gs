function doPost(event) {
  try {
    const payload = JSON.parse(event.postData.contents);
    const expectedApiKey = PropertiesService
      .getScriptProperties()
      .getProperty('APP_SCRIPT_API_KEY');

    if (!expectedApiKey || !constantTimeEquals(payload.api_key, expectedApiKey)) {
      return jsonResponse({ success: false, message: 'Unauthorized' });
    }

    const to = String(payload.to || '').trim();
    const subject = String(payload.subject || '').trim();
    const html = String(payload.html || '');
    const message = String(payload.message || '');

    if (!isValidEmail(to) || !subject || !message || !html) {
      return jsonResponse({ success: false, message: 'Invalid email request' });
    }

    MailApp.sendEmail({
      to: to,
      subject: subject,
      body: message,
      htmlBody: html,
    });

    return jsonResponse({ success: true });
  } catch (error) {
    const details = getErrorMessage(error);
    console.error('Apps Script email request failed: ' + details);
    return jsonResponse({
      success: false,
      message: 'Apps Script email request failed: ' + details,
    });
  }
}

function authorizeMailService() {
  MailApp.getRemainingDailyQuota();
}

function getErrorMessage(error) {
  const message = error && typeof error.message === 'string'
    ? error.message
    : String(error);

  return message.slice(0, 500);
}

function isValidEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function constantTimeEquals(actual, expected) {
  if (typeof actual !== 'string' || typeof expected !== 'string') {
    return false;
  }

  let difference = actual.length ^ expected.length;
  const maxLength = Math.max(actual.length, expected.length);

  for (let index = 0; index < maxLength; index += 1) {
    difference |= (actual.charCodeAt(index) || 0) ^ (expected.charCodeAt(index) || 0);
  }

  return difference === 0;
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
