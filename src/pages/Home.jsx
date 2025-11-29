function Home({ navigate }) {
  return (
    <div className="container">
      <h1>Discover Your Path</h1>
      <p>
        Take our scientifically designed assessment to explore career paths that
        match your strengths, interests, and personality.
      </p>

      <button onClick={() => navigate("assessment")} className="btn-primary">
        Start Assessment
      </button>

      <button onClick={() => navigate("careers")} className="btn-secondary">
        Explore Career Options
      </button>
    </div>
  );
}

export default Home;
