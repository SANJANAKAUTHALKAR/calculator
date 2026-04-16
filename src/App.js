import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const calculate = () => {
    try {
    } catch {
      setInput("Error");
    }
  };

  const clear = () => {
    setInput("");
  };

  return (
    <div className="app">
      <div className="calculator">
        <h1>Calculator</h1>

        <input type="text" value={input} readOnly />

        <div className="buttons">
          {["7","8","9","/"].map(btn => (
            <button onClick={() => handleClick(btn)}>{btn}</button>
          ))}
          {["4","5","6","*"].map(btn => (
            <button onClick={() => handleClick(btn)}>{btn}</button>
          ))}
          {["1","2","3","-"].map(btn => (
            <button onClick={() => handleClick(btn)}>{btn}</button>
          ))}
          {["0",".","=","+"].map(btn => (
            <button
              onClick={btn === "=" ? calculate : () => handleClick(btn)}
              className={btn === "=" ? "equal" : ""}
            >
              {btn}
            </button>
          ))}

          <button className="clear" onClick={clear}>C</button>
        </div>
      </div>
    </div>
  );
}

export default App;