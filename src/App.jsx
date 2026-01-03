import { Route, Routes } from "react-router-dom";
import Sidebar from "./components/sidebar.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Employee from "./pages/Employee.jsx"
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Employee />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
