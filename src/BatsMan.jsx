import React, { useState } from "react";

const BatsMan = () => {
  const countStyle = {
    border: "2px solid red",
    padding: "20px",
    marginBottom: "20px",
  };
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);

  const handleSingle = () => {
    const single = runs + 1;
    setRuns(single);
  };

  const handleFour = () => {
    const four = runs + 4;
    setRuns(four);
  };

  const handleSix = () => {
    const six = runs + 6;
    const updatedSixes = sixes + 1;
    setSixes(updatedSixes);
    setRuns(six);
  };

  return (
    <div style={countStyle}>
      <small>sixes : {sixes}</small>
      <h2>Player : Bangla Bater</h2>
      <h2>Runs : {runs}</h2>
      <button onClick={handleSingle}>Single</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
};

export default BatsMan;
