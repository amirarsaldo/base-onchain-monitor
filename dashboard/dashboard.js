const statusList = document.getElementById('status-list');

const statuses = [
  'Blocks: monitoring enabled',
  'Transactions: watching for activity',
  'Wallets: alerting on significant events',
  'Contracts: event monitoring ready'
];

statuses.forEach((item) => {
  const li = document.createElement('li');
  li.textContent = item;
  statusList.appendChild(li);
});
