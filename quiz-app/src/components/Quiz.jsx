import React from "react";

import QustionCard from "./QustionCard";
import { useState } from "react";
import questions from "../data/questions";

const Quiz = () => {
  const [showResult, setShowResult] = useState(false);
  const radomNum = Math.floor(Math.random() * questions.length);
  const [current, setCurrent] = useState(radomNum);

  const [score, setScore] = useState(0);
  console.log(current);

  const handleAnswer = (seleted) => {
    if (seleted == questions[current].answer) {
      setScore(score + 1);
    } else {
      setShowResult(true);
    }
    const next = current + 1;
    // console.log(next);

    if (next < questions.length) {
      setCurrent(next);
      console.log("clicked");
    } else {
      setShowResult(true);
    }
  };
  //   console.log(current);

  return (
    <div className="quiz">
      <h1>Quiz App</h1>
      {showResult === true ? (
        <div>
          <h2>
            Your Score: {score} / {questions.length}
          </h2>
          <button
            onClick={() => {
              setShowResult(false);
            }}
          >
            Re-Start
          </button>
        </div>
      ) : (
        <QustionCard
          question={questions[current].question}
          options={questions[current].options}
          handleAnswer={handleAnswer}
        />
      )}
    </div>
  );
};

export default Quiz;
