import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Assessment from "./pages/Assessment";
import Results from "./pages/Results";
import Admin from "./pages/Admin";
import Careers from "./pages/Careers";

function App() {
  const [page, setPage] = useState("home");
  const [result, setResult] = useState(null);

  const navigate = (p) => setPage(p);

  return (
    <>
      <Navbar navigate={navigate} />
      {page === "home" && <Home navigate={navigate} />}
      {page === "assessment" && (
        <Assessment navigate={navigate} setResult={setResult} />
      )}
      {page === "results" && <Results navigate={navigate} result={result} />}
      {page === "admin" && <Admin navigate={navigate} />}
      {page === "careers" && <Careers navigate={navigate} />}
    </>
  );
}

export default App;
