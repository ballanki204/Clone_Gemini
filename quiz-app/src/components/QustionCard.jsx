import React from "react";

const QustionCard = ({ options, question, handleAnswer }) => {
  return (
    <div className="quiz-card">
      <h2>Question </h2>
      <p>{question} </p>

      <div>
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => {
              handleAnswer(option);
              console.log(option);
            }}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QustionCard;
