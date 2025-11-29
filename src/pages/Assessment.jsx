import { useState } from "react";

function Assessment({ navigate, setResult }) {
  const questions = JSON.parse(localStorage.getItem("questions")) || [
    "Do you enjoy solving logical problems?",
    "Are you comfortable speaking in front of others?",
    "Do you enjoy working creatively?",
  ];

  const [answers, setAnswers] = useState({});

  const submit = () => {
    let score = Object.values(answers).reduce((a, b) => a + Number(b), 0);

    let career =
      score >= 7
        ? "Technology & Engineering"
        : score >= 5
        ? "Business & Management"
        : "Creative & Arts Industries";

    setResult({ score, career });
    navigate("results");
  };

  return (
    <div className="container">
      <h2>Assessment</h2>
      {questions.map((q, i) => (
        <div className="question-box" key={i}>
          <p>{q}</p>
          <select onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}>
            <option value="">Select</option>
            <option value="3">Strongly Agree</option>
            <option value="2">Agree</option>
            <option value="1">Neutral</option>
            <option value="0">Disagree</option>
          </select>
        </div>
      ))}
      <button className="btn-primary" onClick={submit}>Submit</button>
    </div>
  );
}

export default Assessment;
