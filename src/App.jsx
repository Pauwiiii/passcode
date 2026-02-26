import { useState } from "react";
import "./App.css";

function App() {

  // System PIN state
  const [systemPin, setSystemPin] = useState("1234567890");

  // User input state
  const [input, setInput] = useState("");

  // Display message state
  const [display, setDisplay] = useState("INPUT CODE");

  // Modes: normal, verify current pin, enter new pin
  const [mode, setMode] = useState("normal");


  // Handle number click
  const handleNumber = (num) => {
    setInput((prev) => prev + num);
  };


  // Handle ENTER button
  const handleEnter = () => {

    // NORMAL MODE
    if (mode === "normal") {

      if (input === systemPin) {
        setDisplay("OPEN");
      } else {
        setDisplay("LOCKED");
      }

      setInput("");
      return;
    }


    // VERIFY CURRENT PIN MODE
    if (mode === "verify") {

      if (input === systemPin) {
        setDisplay("ENTER NEW CODE");
        setMode("newpin");
      } else {
        setDisplay("INVALID CODE");
      }

      setInput("");
      return;
    }


    // NEW PIN MODE
    if (mode === "newpin") {

      if (input.length >= 8) {
        setSystemPin(input);
        setDisplay("CHANGE CODE SUCCESSFUL");
        setMode("normal");
      } else {
        setDisplay("CODE SHOULD BE 8 DIGITS");
      }

      setInput("");
      return;
    }

  };


  // Handle RESET button
  const handleReset = () => {
    setInput("");
    setDisplay("INPUT CODE");
    setMode("normal");
  };


  // Handle PIN change button
  const handlePinChange = () => {
    setInput("");
    setDisplay("ENTER CURRENT CODE");
    setMode("verify");
  };


  // Handle NAME button
  const handleName = () => {
    setDisplay("PAULINE BERNADETTE S. OCHOA");
    setInput("");
  };


  // Handle SUBJECT button
  const handleSubj = () => {
    setDisplay("C-PEITEL3");
    setInput("");
  };


  return (
    <div className="container">


      <div className="display">
        <p>{input || display}</p>
      </div>


      <div className="keypad">

        {/* Row 1 */}
        <button onClick={() => handleNumber("7")}>7</button>
        <button onClick={() => handleNumber("8")}>8</button>
        <button onClick={() => handleNumber("9")}>9</button>

        {/* Row 2 */}
        <button onClick={() => handleNumber("4")}>4</button>
        <button onClick={() => handleNumber("5")}>5</button>
        <button onClick={() => handleNumber("6")}>6</button>

        {/* Row 3 */}
        <button onClick={() => handleNumber("1")}>1</button>
        <button onClick={() => handleNumber("2")}>2</button>
        <button onClick={() => handleNumber("3")}>3</button>

        {/* Row 4 */}
        <button onClick={handleReset}>RESET</button>
        <button onClick={() => handleNumber("0")}>0</button>
        <button onClick={handleEnter}>ENTER</button>

        {/* Row 5 */}
        <button onClick={handleName}>NAME</button>
        <button onClick={handleSubj}>SUBJ</button>
        <button onClick={handlePinChange}>PIN</button>

      </div>

    </div>
  );
}

export default App;