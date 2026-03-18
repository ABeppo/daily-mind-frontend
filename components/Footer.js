const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>© 2026 Daily Mind. Tous droits réservés.</p>
    </footer>
  );
};

const styles = {
  footer: {
    textAlign: "center",
    padding: "1rem",
    marginTop: "2rem",
    borderTop: "1px solid #ccc",
    color: "#555",
  },
};

export default Footer;