import { useState } from "react";

function Admin() {
  const [questions, setQuestions] = useState(
    JSON.parse(localStorage.getItem("questions")) || []
  );
  const [newQ, setNewQ] = useState("");

  const add = () => {
    if (!newQ) return;
    const updated = [...questions, newQ];
    setQuestions(updated);
    localStorage.setItem("questions", JSON.stringify(updated));
    setNewQ("");
  };

  return (
    <div className="container">
      <h2>Admin Panel</h2>

      <input
        value={newQ}
        placeholder="Add new question..."
        onChange={(e) => setNewQ(e.target.value)}
      />
      <button onClick={add} className="btn-primary">Add Question</button>

      <ul>
        {questions.map((q, i) => (
          <li key={i}>{q}</li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;
