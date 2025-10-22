import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Counter from "./Counter";
import BatsMan from "./BatsMan";

function App() {
  const [count, setCount] = useState(0);

  const handleAdd5 = (num) => {
    const newNumber = num + 5;
    return alert(newNumber);
  };

  return (
    <>
      <div>
        <h1>React Core concepts part2</h1>
        <BatsMan></BatsMan>
        <Counter></Counter>
        <button onClick={() => alert("hello from gello ")}>Click Me</button>
        <button onClick={() => handleAdd5(5)}>Add 5</button>
      </div>
    </>
  );
}

export default App;
