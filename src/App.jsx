import React from "react";

export default function App() {
  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.logo}>MyApp</h1>
        <input placeholder="Search..." style={styles.search} />
        <div style={styles.profile}>👤</div>
      </div>

      {/* Cards */}
      <div style={styles.cardGrid}>
        {["Users", "Revenue", "Orders", "Growth"].map((item, i) => (
          <div key={i} style={styles.card}>
            <h3>{item}</h3>
            <p style={styles.bigText}>12,345</p>
            <span style={styles.subText}>+12% this week</span>
          </div>
        ))}
      </div>

      {/* Content Section */}
      <div style={styles.contentGrid}>
        <div style={styles.bigBox}>
          <h2>Analytics</h2>
          <div style={styles.placeholder}>Chart Area</div>
        </div>

        <div style={styles.sideBox}>
          <h2>Activity</h2>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={styles.activityItem}>
              Action {i}
              <span>2h ago</span>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={styles.tableBox}>
        <h2>Users</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4].map((i) => (
              <tr key={i}>
                <td>User {i}</td>
                <td>user{i}@mail.com</td>
                <td style={{ color: "limegreen" }}>Active</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg, #0f172a, #020617)",
    color: "white",
    minHeight: "100vh",
    padding: "20px",
  },

  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "30px",
  },

  logo: {
    fontSize: "24px",
  },

  search: {
    padding: "8px",
    borderRadius: "8px",
    border: "none",
    width: "200px",
  },

  profile: {
    fontSize: "20px",
  },

  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "rgba(255,255,255,0.05)",
    padding: "20px",
    borderRadius: "15px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
  },

  bigText: {
    fontSize: "28px",
    fontWeight: "bold",
  },

  subText: {
    color: "#9ca3af",
  },

  contentGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "20px",
    marginTop: "30px",
  },

  bigBox: {
    background: "rgba(255,255,255,0.05)",
    padding: "20px",
    borderRadius: "15px",
  },

  sideBox: {
    background: "rgba(255,255,255,0.05)",
    padding: "20px",
    borderRadius: "15px",
  },

  placeholder: {
    height: "150px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "gray",
  },

  activityItem: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
    fontSize: "14px",
  },

  tableBox: {
    marginTop: "30px",
    background: "rgba(255,255,255,0.05)",
    padding: "20px",
    borderRadius: "15px",
  },

  table: {
    width: "100%",
    marginTop: "10px",
    borderCollapse: "collapse",
  },
};