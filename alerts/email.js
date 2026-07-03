function sendEmailAlert(message) {
  return {
    channel: 'email',
    message,
    sent: true
  };
}

module.exports = {
  sendEmailAlert
};
