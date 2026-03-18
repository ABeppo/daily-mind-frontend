const Card = ({ title, content, onDelete, onEdit }) => {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      {mood && <span style={{ fontSize: "1.5rem" }}>{mood}</span>}
      <p>{content}</p>
      <div style={styles.buttons}>
        <button onClick={onEdit}>Edit</button>
        <button onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "1rem",
    width: "250px",
    margin: "0.5rem",
  },
  buttons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "0.5rem",
  },
};

export default Card;