import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { logout } = useAuth();

  return (
    <div>
      <h1>Dashboard</h1>

      <nav style={{ display: "flex", gap: "10px" }}>
        <Link to="profile">Profile</Link>
        <Link to="settings">Settings</Link>
        <Link to="notifications">Notifications</Link>
        <button onClick={logout}>Logout</button>
      </nav>

      <hr />
      <Outlet />
    </div>
  );
};

export default Dashboard;
