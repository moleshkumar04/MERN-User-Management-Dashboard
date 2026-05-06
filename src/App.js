import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const API = "http://localhost:5004";

  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [activity, setActivity] = useState([]);
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);
  const [undoData, setUndoData] = useState(null);

  const USERS_PER_PAGE = 5;

  /* ================= AUTO MESSAGE ================= */
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  /* ================= FETCH USERS ================= */
  useEffect(() => {
    fetchUsers();
  }, []);

  const logActivity = (text) => {
    setActivity(prev => [text, ...prev.slice(0, 9)]);
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/users`);
      setUsers(res.data);
      setMessage("🔄 Data refreshed");
    } catch {
      setMessage("❌ Fetch failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= ADD ================= */
  const addUser = async () => {
    if (!name.trim()) return setMessage("⚠️ Enter name");

    try {
      await axios.post(`${API}/users`, {
        name,
        favorite: false,
        createdAt: new Date()
      });

      setName("");
      setMessage("✅ Added");
      logActivity(`➕ Added ${name}`);
      fetchUsers();
    } catch {
      setMessage("❌ Add failed");
    }
  };

  /* ================= DELETE ================= */
  const deleteUser = async (user) => {
    if (!window.confirm("Delete user?")) return;

    try {
      setUndoData(user);
      await axios.delete(`${API}/users/${user._id}`);
      setMessage("❌ Deleted (Undo available)");
      logActivity(`🗑 Deleted ${user.name}`);
      fetchUsers();
    } catch {
      setMessage("❌ Delete failed");
    }
  };

  /* ================= UNDO ================= */
  const undoDelete = async () => {
    if (!undoData) return;

    await axios.post(`${API}/users`, undoData);
    setUndoData(null);
    setMessage("♻️ Undo success");
    fetchUsers();
  };

  /* ================= UPDATE ================= */
  const updateUser = async () => {
    try {
      await axios.put(`${API}/users/${editId}`, { name });
      setEditId(null);
      setName("");
      setMessage("✏️ Updated");
      fetchUsers();
    } catch {
      setMessage("❌ Update failed");
    }
  };

  const startEdit = (user) => {
    setName(user.name);
    setEditId(user._id);
  };

  /* ================= FIXED FAVORITE ================= */
const toggleFavorite = async (user) => {
  try {
    const updatedUser = {
      ...user,
      favorite: !user.favorite
    };

    // ✅ Update UI instantly (IMPORTANT FIX)
    setUsers(prev =>
      prev.map(u =>
        u._id === user._id ? updatedUser : u
      )
    );

    // ✅ Update DB
    await axios.put(`${API}/users/${user._id}`, updatedUser);

    setMessage("⭐ Favorite updated");
    logActivity(`⭐ Toggled favorite ${user.name}`);

  } catch {
    setMessage("❌ Favorite failed");
  }
};

  /* ================= SELECT ================= */
  const toggleSelect = (id) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  const deleteSelected = async () => {
    try {
      await Promise.all(
        selected.map(id => axios.delete(`${API}/users/${id}`))
      );
      setSelected([]);
      setMessage("🧹 Bulk deleted");
      fetchUsers();
    } catch {
      setMessage("❌ Bulk delete failed");
    }
  };

  /* ================= EXPORT ================= */
  const exportData = () => {
    const blob = new Blob([JSON.stringify(users, null, 2)]);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "users.json";
    link.click();
  };

  /* ================= FIXED SEARCH ================= */
  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  /* 👉 IMPORTANT FIX */
  useEffect(() => {
    setPage(1);
  }, [search]);

  const paginated = filtered.slice(
    (page - 1) * USERS_PER_PAGE,
    page * USERS_PER_PAGE
  );

  /* ================= UI ================= */
  return (
    <div className={darkMode ? "app dark" : "app"}>

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>🚀 Dashboard</h2>

        <div className="stat">
          <p>Total</p>
          <h1>{users.length}</h1>
        </div>

        <div className="stat">
          <p>Favorites</p>
          <h1>{users.filter(u => u.favorite).length}</h1>
        </div>

        <button onClick={fetchUsers}>🔄 Refresh</button>
        <button onClick={exportData}>📁 Export</button>
        <button onClick={deleteSelected}>🧹 Delete Selected</button>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        {undoData && (
          <button onClick={undoDelete}>♻️ Undo</button>
        )}
      </div>

      {/* MAIN */}
      <div className="main">
        <h1>User Manager</h1>

        {message && <div className="toast">{message}</div>}

        {/* SEARCH */}
        <input
          className="full-input"
          placeholder="🔍 Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* FORM */}
        <div className="form full-row">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
          />

          <button onClick={editId ? updateUser : addUser}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* LIST */}
        <div className="list">
          {loading ? (
            <p>Loading...</p>
          ) : paginated.length === 0 ? (
            <p>No users found</p>
          ) : (
            paginated.map(user => (
              <div className="user-card" key={user._id}>
                <input
                  type="checkbox"
                  onChange={() => toggleSelect(user._id)}
                />

                <span>
                  {user.favorite ? "⭐ " : ""}
                  {user.name}
                </span>

                <div className="actions">
                  <button onClick={() => toggleFavorite(user)}>⭐</button>
                  <button onClick={() => startEdit(user)}>✏️</button>
                  <button onClick={() => deleteUser(user)}>🗑</button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* PAGINATION */}
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>⬅</button>
          <span>Page {page}</span>
          <button disabled={paginated.length < USERS_PER_PAGE} onClick={() => setPage(p => p + 1)}>➡</button>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <h3>📊 Activity</h3>
        {activity.map((a, i) => <p key={i}>{a}</p>)}
      </div>

    </div>
  );
}

export default App;