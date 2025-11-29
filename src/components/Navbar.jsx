const Navbar = ({ navigate }) => {
  return (
    <nav className="navbar">
      <h2 className="logo">Career Assessment Tool</h2>
      <ul>
        <li onClick={() => navigate("home")}>Home</li>
        <li onClick={() => navigate("careers")}>Discover Careers</li>
        <li onClick={() => navigate("assessment")}>Assessment</li>
        <li onClick={() => navigate("admin")}>Admin</li>
      </ul>
    </nav>
  );
};

export default Navbar;
