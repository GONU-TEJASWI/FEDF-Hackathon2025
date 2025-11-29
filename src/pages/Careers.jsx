function Careers() {
  const careers = [
    "Software Engineering",
    "Business Management",
    "Graphic Design",
    "Medical & Healthcare",
    "Marketing & Communications",
  ];

  return (
    <div className="container">
      <h2>Career Paths to Explore</h2>
      <p>Select a field to understand skills, growth, and job roles.</p>

      <ul className="career-list">
        {careers.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

export default Careers;
