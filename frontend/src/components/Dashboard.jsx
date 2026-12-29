import Leads from "./Leads";
function Dashboard({ admin, onLogout }) {
  return (
    <div className="dashboard">
      <header>
        <h2>Client Lead Management System</h2>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main>
        <h1>Welcome, {admin.username}!</h1>
        <p>Manage and track your client leads here.</p>
        <Leads />
      </main>
    </div>
  );
}

export default Dashboard;