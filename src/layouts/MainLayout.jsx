import { Link, Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-brand">
          <Link to="/">
            <h1>🛍️ ProductManager</h1>
          </Link>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">Dashboard</Link>
          <Link to="/create" className="nav-link create-link">+ New Product</Link>
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>© 2024 ProductManager - All rights reserved</p>
      </footer>
    </div>
  );
}

export default MainLayout;