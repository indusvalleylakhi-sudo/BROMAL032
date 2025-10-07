
import React, { useState } from 'react';

const AdminDashboard = () => {
  const [users, setUsers] = useState([
    { id: 1, username: 'user1', email: 'user1@email.com' },
    { id: 2, username: 'user2', email: 'user2@email.com' },
  ]);
  const [stocks, setStocks] = useState([
    { symbol: 'AAPL', industry: 'Tech', volume: 1200000 },
    { symbol: 'TSLA', industry: 'Auto', volume: 900000 },
  ]);
  const [csvFile, setCsvFile] = useState(null);
  const [newUser, setNewUser] = useState({ username: '', email: '' });

  const handleAddUser = () => {
    if (newUser.username && newUser.email) {
      setUsers([...users, { ...newUser, id: Date.now() }]);
      setNewUser({ username: '', email: '' });
    }
  };

  const handleRemoveUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const handleCsvUpload = (e) => {
    setCsvFile(e.target.files[0]);
    // In a real app, parse and update stocks here
  };

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar for admin actions */}
      <aside className="bg-white p-4 border-end" style={{ width: 280 }}>
        <h4 className="mb-4"><i className="fas fa-user-shield me-2 text-primary"></i>Admin Actions</h4>
        <div className="mb-4">
          <h5 className="mb-3"><i className="fas fa-user-plus me-2 text-success"></i>Add User</h5>
          <input className="form-control mb-2" placeholder="Username" value={newUser.username} onChange={e => setNewUser({ ...newUser, username: e.target.value })} />
          <input className="form-control mb-2" placeholder="Email" value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} />
          <button className="btn btn-success w-100" onClick={handleAddUser}><i className="fas fa-plus me-1"></i>Add User</button>
        </div>
        <div className="mb-4">
          <h5 className="mb-3"><i className="fas fa-file-csv me-2 text-info"></i>Upload Stocks CSV</h5>
          <input className="form-control" type="file" accept=".csv" onChange={handleCsvUpload} />
        </div>
      </aside>
      {/* Main Content */}
      <main className="flex-grow-1 p-4">
        <h2 className="mb-4"><i className="fas fa-tools me-2 text-primary"></i>Admin Dashboard</h2>
        <div className="row g-4 mb-4">
          <div className="col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title mb-3"><i className="fas fa-users me-2 text-success"></i>Users</h5>
                <div className="table-responsive">
                  <table className="table table-bordered table-hover align-middle mb-0">
                    <thead className="table-light"><tr><th>Username</th><th>Email</th><th>Actions</th></tr></thead>
                    <tbody>
                      {users.map(u => (
                        <tr key={u.id}>
                          <td>{u.username}</td>
                          <td>{u.email}</td>
                          <td><button className="btn btn-sm btn-danger" onClick={() => handleRemoveUser(u.id)}><i className="fas fa-trash"></i></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title mb-3"><i className="fas fa-database me-2 text-info"></i>Stocks</h5>
                <div className="table-responsive">
                  <table className="table table-bordered table-hover align-middle mb-0">
                    <thead className="table-light"><tr><th>Symbol</th><th>Industry</th><th>Volume</th></tr></thead>
                    <tbody>
                      {stocks.map(s => (
                        <tr key={s.symbol}>
                          <td>{s.symbol}</td>
                          <td>{s.industry}</td>
                          <td>{s.volume.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card shadow-sm mt-4">
          <div className="card-body">
            <h5 className="card-title mb-3"><i className="fas fa-chart-bar me-2 text-primary"></i>Volume Chart</h5>
            <div className="bg-light rounded" style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>[Volume Chart Here]</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
