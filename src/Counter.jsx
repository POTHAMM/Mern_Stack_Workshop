import React, { useState } from 'react';

function Counter() {
  var a = 12;
  const [counter, setCounter] = useState(0);
  const [msg, setMsg] = useState("");

  const incrementData = () => {
    if (counter >= 5) {
      setMsg("Sorry >5");
    } else {
      setCounter(counter + 1);
      setMsg("");
    }
  };

  const decrementData = () => {
    if (counter <= 0) {
      setMsg("Sorry <0");
    } else {
      setCounter(counter - 1);
      setMsg("");
    }
  };

  return (
    <>
      <p style={{ color: 'red' }}>A is {a}</p>
      <h1>Counter Value is {counter}</h1>
      <input type="button" onClick={incrementData} value="+" />
      <input type="button" onClick={decrementData} value="-" />
      <input type="button" onClick={() => setCounter(0)} value="x" />
      <p>{msg}</p>
    </>
  );
}

export default Counter;