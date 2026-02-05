import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const Increment = () => {
    setCount(count + 1);
  };
  const Decrement = () => {
    setCount(count - 1);
  };
  const Reset = () => {
    setCount(0);
  };
  return (
    <div>
      <h1>{count}</h1>

      <button onClick={Increment}>incre</button>
      <button onClick={Decrement} disabled={count === 0}>
        decre
      </button>
      <button onClick={Reset}>reset</button>
    </div>
  );
};

export default Counter;
