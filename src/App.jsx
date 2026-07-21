import React from "react";
import Joke from "./component/Joke";
import neonLogo from "./neon_smiley_face.png";

const App = () => {
  return (
    <div className="app-container">
      <div className="logo-wrapper">
        <img src={neonLogo} alt="Neon Smiley Face" className="neon-logo" />
      </div>
      <h1>Joke Generator</h1>
      <p className="joke-tagline">// a random joke, every time you ask</p>
      <Joke />
    </div>
  );
};

export default App;
