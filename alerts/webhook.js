function sendWebhookAlert(message) {
  return {
    channel: 'webhook',
    message,
    sent: true
  };
}

module.exports = {
  sendWebhookAlert
};
