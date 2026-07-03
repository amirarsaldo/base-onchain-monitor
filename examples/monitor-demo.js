const { monitorBlocks } = require('../monitor/blocks');
const { monitorTransactions } = require('../monitor/transactions');
const { monitorWallets } = require('../monitor/wallets');
const { monitorContracts } = require('../monitor/contracts');
const { sendEmailAlert } = require('../alerts/email');
const { sendTelegramAlert } = require('../alerts/telegram');
const { sendWebhookAlert } = require('../alerts/webhook');

console.log('Monitoring demo started');
console.log(monitorBlocks());
console.log(monitorTransactions());
console.log(monitorWallets());
console.log(monitorContracts());
console.log(sendEmailAlert('Example alert'));
console.log(sendTelegramAlert('Example alert'));
console.log(sendWebhookAlert('Example alert'));
