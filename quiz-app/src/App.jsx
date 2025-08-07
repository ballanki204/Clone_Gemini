import React from "react";
import Quiz from "./components/Quiz";
import Navbar from "./components/Navbar/Navbar";

const App = () => {
  return (
    <div className="App">
      <Navbar />
      <Quiz />
    </div>
  );
};

export default App;
