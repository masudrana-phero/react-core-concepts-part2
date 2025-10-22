import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const countStyle = {
    border: "2px solid red",
    padding: "20px",
  };

  const handleCount = () => {
    const neCount = count + 1;
    setCount(neCount);
  };

  return (
    <div style={countStyle}>
      <h2>Count : {count}</h2>
      <button onClick={handleCount}>Add</button>
    </div>
  );
};

export default Counter;
