import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://6996bbf77d178643657520bc.mockapi.io/react/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // --- Styles Object ---
  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#f0f4f8",
      // Ensures the container takes up the full width and height of the screen
      width: "100vw",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "40px 20px",
      boxSizing: "border-box",
    },
    header: {
      marginBottom: "30px",
      color: "#1E3A8A",
      fontSize: "2.5rem",
      fontWeight: "700",
    },
    tableWrapper: {
      width: "100%",
      maxWidth: "1200px",
      overflowX: "auto",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      borderRadius: "12px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      backgroundColor: "#ffffff",
      fontSize: "1rem",
    },
    thead: {
      backgroundColor: "#1E40AF",
      color: "white",
    },
    th: {
      padding: "18px",
      textAlign: "left",
      textTransform: "uppercase",
      letterSpacing: "0.05em",
    },
    td: {
      padding: "16px",
      borderBottom: "1px solid #e2e8f0",
    },
    statusMessage: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      fontSize: "1.5rem",
      color: "#1E3A8A"
    }
  };

  if (loading) return <div style={styles.statusMessage}><h2>Loading Users...</h2></div>;
  
  if (error) return <div style={{...styles.statusMessage, color: "red"}}><h2>Error: {error}</h2></div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>User Directory</h1>

      {users.length === 0 ? (
        <p style={{ color: "#555", fontSize: "1.2rem" }}>No users found.</p>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thead}>
                <th style={{ ...styles.th, width: "10%", textAlign: "center" }}>ID</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email Address</th>
                <th style={styles.th}>Country</th>
                <th style={styles.th}>Phone</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr
                  key={user.id}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc",
                    transition: "all 0.2s ease",
                    cursor: "pointer"
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = "#dbeafe";
                    e.currentTarget.style.transform = "scale(1.002)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = index % 2 === 0 ? "#ffffff" : "#f8fafc";
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  <td style={{ ...styles.td, textAlign: "center", fontWeight: "bold", color: "#64748b" }}>
                    {user.id}
                  </td>
                  <td style={{ ...styles.td, color: "#1e293b", fontWeight: "500" }}>
                    {user.name}
                  </td>
                  <td style={{ ...styles.td, color: "#475569" }}>
                    {user.email}
                  </td>
                  <td style={{ ...styles.td, color: "#475569" }}>
                    {user.address}
                  </td>
                  <td style={{ ...styles.td, color: "#475569" }}>
                    {user.phone}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;