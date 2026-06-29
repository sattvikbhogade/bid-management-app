import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

const mainLinks = [
  { to: "/", label: "Bid" },
  { to: "/pod", label: "POD" },
  { to: "/vendor", label: "Vendor" },
  { to: "/user", label: "User" },
];

const footerLinks = [
  { to: "/settings", label: "Settings" },
  { to: "/profile", label: "Profile" },
  { to: "/contact", label: "Contact Us" },
  { to: "/logout", label: "Logout" },
];

function Sidebar() {
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <img
          src="https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding=gif@go-bids-logistic.avif"
          alt="logo-image"
          className="logo-img"
        />
        <span className="logo-text">LOGISTIC</span>
      </div>

      <nav className="sidebar-nav">
        <ul className="nav-list">
          {mainLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`nav-link ${location.pathname === link.to ? "active" : ""}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav className="sidebar-footer">
        <ul className="nav-list">
          {footerLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`nav-link ${location.pathname === link.to ? "active" : ""}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
