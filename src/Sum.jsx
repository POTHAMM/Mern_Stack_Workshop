import React, { useState } from 'react';

function Sum() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [total, setTotal] = useState(null);

  const calculateSum = () => {
    const sum = Number(num1) + Number(num2);
    setTotal(sum);
  };

  const resetData = () => {
    setNum1("");
    setNum2("");
    setTotal(null);
  };

  return (
    <>
      <h1>Calculate Sum</h1>
      
      <input 
        type="text" 
        placeholder="Enter first number" 
        value={num1} 
        onChange={(e) => setNum1(e.target.value)} 
      />
      
      <span style={{ margin: '0 10px' }}>+</span>
      
      <input 
        type="text" 
        placeholder="Enter second number" 
        value={num2} 
        onChange={(e) => setNum2(e.target.value)} 
      />
      
      <br /><br />
      <input type="button" onClick={calculateSum} value="Calculate" />
      <input type="button" onClick={resetData} value="Reset" style={{ marginLeft: '10px' }} />

      {total !== null && (
        <h2 style={{ color: 'green' }}>Result: {total}</h2>
      )}
    </>
  );
}

export default Sum;