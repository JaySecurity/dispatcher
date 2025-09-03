import { useState } from "react";
import logo from "./assets/images/logo-universal.png";
import "./App.css";
import { Greet, Login } from "../wailsjs/go/main/App";

function App() {
  const [resultText, setResultText] = useState(
    "Please enter your name below 👇",
  );
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");
  const updateName = (e: any) => setName(e.target.value);
  const updatePass = (e: any) => setPass(e.target.value);
  const updateResultText = (result: string) =>
    setResultText(`${result} Logged In!`);
  const errorResultText = (result: string) =>
    setResultText(`${result} Ah Shit!`);

  function login() {
    Login(name, pass).then(updateResultText).catch(errorResultText);
  }

  return (
    <div id="App">
      <img src={logo} id="logo" alt="logo" />
      <div id="result" className="result">
        {resultText}
      </div>
      <div id="input" className="input-box">
        <input
          id="name"
          className="input"
          onChange={updateName}
          autoComplete="off"
          name="input"
          type="text"
        />
        {/* <button className="btn" onClick={greet}>Greet</button> */}
      </div>
      <div id="input" className="input-box">
        <input
          id="pass"
          className="input"
          onChange={updatePass}
          autoComplete="off"
          name="input"
          type="text"
        />
        <button className="btn" onClick={login}>
          Greet
        </button>
      </div>
    </div>
  );
}

export default App;
