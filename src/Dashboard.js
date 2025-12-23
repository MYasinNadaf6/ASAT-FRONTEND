import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
if (!localStorage.getItem("token")) {
  window.location.href = "/";
}

  const email = "myasin@gmail.com"; // later get from backend
  const memberSince = "December 2025";
  const viewedProducts = 0;
const navigate = useNavigate();

const logout = () => {
  localStorage.removeItem("token");
  navigate("/");
};

  return (
    <>
      {/* TOP NAVBAR */}
      <nav className="navbar">
        <div className="logo">⚙ IndustrialTech</div>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About Us</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
<button className="dashboard-btn" onClick={logout}>
  Logout
</button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="container">

        {/* STATS ROW */}
        <div className="stats">
          <div className="stat-card">
            <div className="icon blue">👤</div>
            <div>
              <p className="label">Account</p>
              <p className="value">{email}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="icon green">👁</div>
            <div>
              <p className="label">Viewed Products</p>
              <p className="value">{viewedProducts}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="icon purple">📦</div>
            <div>
              <p className="label">Member Since</p>
              <p className="value">{memberSince}</p>
            </div>
          </div>
        </div>

        {/* RECENTLY VIEWED */}
        <div className="card large">
          <h3>Recently Viewed Products</h3>

          <div className="empty">
            <div className="empty-icon">👁</div>
            <h4>No Products Viewed Yet</h4>
            <p>Start exploring our products to see them here</p>
            <button className="primary-btn">Browse Products</button>
          </div>
        </div>

        {/* ACTION CARDS */}
        <div className="actions">
          <div className="action-card">
            <div className="icon blue">📦</div>
            <h4>Browse Products</h4>
            <p>Explore our complete catalog</p>
          </div>

          <div className="action-card">
            <div className="icon blue">📞</div>
            <h4>Contact Sales</h4>
            <p>Get in touch with our team</p>
          </div>

          <div className="action-card">
            <div className="icon blue">👁</div>
            <h4>About Us</h4>
            <p>Learn more about our company</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
