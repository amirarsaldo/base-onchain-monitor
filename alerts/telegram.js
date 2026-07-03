function sendTelegramAlert(message) {
  return {
    channel: 'telegram',
    message,
    sent: true
  };
}

module.exports = {
  sendTelegramAlert
};
