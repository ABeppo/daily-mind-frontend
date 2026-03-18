const Header = () => {
  return (
    <header style={styles.header}>
      <h1>Daily Mind</h1>
      <button style={styles.button}>Logout</button>
    </header>
  );
};

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#4F46E5",
    color: "white",
  },
  button: {
    backgroundColor: "#E0E7FF",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Header;