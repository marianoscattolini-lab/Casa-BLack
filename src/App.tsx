import React, { useEffect, useState } from 'react';
import firebase from 'firebase/app';
import 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const firestore = firebase.firestore();

interface Transaction {
  id: string;
  amount: number;
  description: string;
}

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [newTransaction, setNewTransaction] = useState<Transaction>({ id: '', amount: 0, description: '' });

  useEffect(() => {
    const unsubscribe = firestore.collection('transactions').onSnapshot(snapshot => {
      const fetchedTransactions: Transaction[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Transaction)
      }));
      setTransactions(fetchedTransactions);
    });
    return () => unsubscribe();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewTransaction(prev => ({ ...prev, [name]: name === 'amount' ? Number(value) : value }));
  };

  const handleAddTransaction = async () => {
    if (newTransaction.amount > 0 && newTransaction.description) {
      await firestore.collection('transactions').add(newTransaction);
      setNewTransaction({ id: '', amount: 0, description: '' });
    } else {
      alert("Please enter valid transaction details");
    }
  };

  return (
    <div>
      <h1>Transaction List</h1>
      <ul>
        {transactions.map(transaction => (
          <li key={transaction.id}>{transaction.description}: ${transaction.amount}</li>
        ))}
      </ul>
      <input type="number" name="amount" value={newTransaction.amount} onChange={handleInputChange} placeholder="Amount" />
      <input type="text" name="description" value={newTransaction.description} onChange={handleInputChange} placeholder="Description" />
      <button onClick={handleAddTransaction}>Add Transaction</button>
    </div>
  );
};

export default App;