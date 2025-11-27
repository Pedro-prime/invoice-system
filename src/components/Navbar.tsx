interface NavbarProps {
  activePage: "dashboard" | "add" | "list";
  setActivePage: (page: "dashboard" | "add" | "list") => void;
}

export default function Navbar({ activePage, setActivePage }: NavbarProps) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <a className="navbar-brand" href="#">Invoice App</a>
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <button
              className={`nav-link btn btn-link ${activePage === "dashboard" ? "text-white fw-bold" : "text-light"}`}
              onClick={() => setActivePage("dashboard")}
            >
              Dashboard
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link btn btn-link ${activePage === "add" ? "text-white fw-bold" : "text-light"}`}
              onClick={() => setActivePage("add")}
            >
              Add Invoice
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link btn btn-link ${activePage === "list" ? "text-white fw-bold" : "text-light"}`}
              onClick={() => setActivePage("list")}
            >
              Invoice List
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
