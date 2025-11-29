function Results({ navigate, result }) {
  return (
    <div className="container">
      <h2>Your Assessment Result</h2>

      {result ? (
        <>
          <h3>Score: {result.score}</h3>
          <p>Recommended Career Path:</p>
          <h2 style={{ color: "#3b82f6" }}>{result.career}</h2>
        </>
      ) : (
        <p>No data available.</p>
      )}

      <button onClick={() => navigate("home")} className="btn-secondary">
        Back to Home
      </button>
    </div>
  );
}

export default Results;
