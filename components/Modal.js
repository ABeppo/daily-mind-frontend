import { useState } from "react";

const Modal = ({ isOpen, onClose, onSave, note }) => {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [mood, setMood] = useState(note?.mood || "")
  const moods = ["😊", "😐", "😔", "😡", "😴"]; // Exemples d’emoji pour mood


  if (!isOpen) return null;
  const handleSave = () => {
    onSave({ ...note, title, content, mood });
    setTitle("");
    setContent("");
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>{note ? "Modifier la note" : "Ajouter une note"}</h3>
        <input
          type="text"
          placeholder="Titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <textarea
          placeholder="Contenu"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={styles.textarea}
        />
        <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}>
            <option value="">Choisir un mood</option>
                 {moods.map((m) => (
                    <option key={m} value={m}>
                        {m}
                    </option>
                ))}
        </select>

        <div style={styles.buttons}>
          <button onClick={handleSave} style={styles.saveButton}>
            {note ? "Modifier" : "Ajouter"}
          </button>
          <button onClick={onClose} style={styles.cancelButton}>
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "8px",
    width: "400px",
    maxWidth: "90%",
  },
  input: { width: "100%", marginBottom: "1rem", padding: "0.5rem" },
  textarea: { width: "100%", height: "100px", padding: "0.5rem" },
  buttons: { display: "flex", justifyContent: "space-between", marginTop: "1rem" },
  saveButton: { backgroundColor: "#4F46E5", color: "white", padding: "0.5rem 1rem", border: "none", borderRadius: "5px", cursor: "pointer" },
  cancelButton: { backgroundColor: "#ccc", padding: "0.5rem 1rem", border: "none", borderRadius: "5px", cursor: "pointer" },
};

export default Modal;