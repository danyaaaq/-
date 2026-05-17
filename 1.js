const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};
const account = {
  balance: 1,
  transactions: [],
  createTransaction(amount, type) {
    const transaction = {
      id: Date.now(),
      type,
      amount,
    };
    return transaction;
  },
  deposit(amount) {
    const { balance, transactions } = this;
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
    this.balance = balance + amount;
    this.transactions = [...transactions, transaction];
  },
  withdraw(amount) {
    const { balance, transactions } = this;
    if (amount > balance) {
      console.log('Недостатньо коштів для зняття цієї суми');
      return;
    }
    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.balance = balance - amount;
    this.transactions = [...transactions, transaction];
  },
  getBalance() {
    const { balance } = this;
    return balance;
  },
  getTransactionDetails(id) {
    const { transactions } = this;
    return transactions.find(({ id: transactionId }) => transactionId === id);
  },
  getTransactionTotal(type) {
    const { transactions } = this;
    return transactions
      .filter(({ type: transactionType }) => transactionType === type)
      .reduce((total, { amount }) => total + amount, 0);
  },
}
account.deposit(100);
account.withdraw(30);
const id = account.transactions[0].id;
const result = account.getTransactionDetails(id);
console.log(result);
console.log(account.getBalance());