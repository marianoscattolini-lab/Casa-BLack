import React, { useState } from 'react';

const App = () => {
  const [transactionType, setTransactionType] = useState('');
  const [error, setError] = useState('');

  const handleTransactionTypeChange = (event) => {
    setTransactionType(event.target.value);
    if (event.target.value === '') {
      setError('Transaction type is required');
    } else {
      setError('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!transactionType) {
      setError('Please select a transaction type');
      return;
    }
    alert(`Transaction type submitted: ${transactionType}`);
  };

  return (
    <div>
      <h1>Transaction Form</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Transaction Type:
          <select value={transactionType} onChange={handleTransactionTypeChange}>
            <option value="">Select...</option>
            <option value="deposit">Deposit</option>
            <option value="withdrawal">Withdrawal</option>
          </select>
        </label>
        {error && <div style={{ color: 'red' }}>{error}</div>}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default App;