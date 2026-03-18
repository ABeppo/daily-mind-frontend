import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Card from "../components/Card";
import Modal from "../components/Modal";
import { fetchNotes, addNote, deleteNote } from "../services/api";

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const loadNotes = async () => {
    try {
      const data = await fetchNotes();
      setNotes(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setNotes(notes.filter((note) => note.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSave = async (note) => {
    try {
      const savedNote = await addNote(note);
      if (editingNote) {
        // Modifier une note existante
        setNotes(notes.map((n) => (n.id === savedNote.id ? savedNote : n)));
      } else {
        // Ajouter une nouvelle note
        setNotes([savedNote, ...notes]);
      }
      setIsModalOpen(false);
      setEditingNote(null);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <div>
      <Header />
      <main style={styles.main}>
        <h2>Bonjour Antoine !</h2>
        <button style={styles.addButton} onClick={() => setIsModalOpen(true)}>
          Ajouter une note
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div style={styles.cardsContainer}>
          {notes.map((note) => (
            <Card
              key={note.id}
              title={note.title}
              content={note.content}
              onDelete={() => handleDelete(note.id)}
              onEdit={() => {
                setEditingNote(note);
                setIsModalOpen(true);
              }}
            />
          ))}
        </div>
      </main>
      <Footer />
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSave}
        note={editingNote}
      />
    </div>
  );
};

const styles = {
  main: { padding: "2rem" },
  addButton: {
    padding: "0.5rem 1rem",
    marginBottom: "1rem",
    backgroundColor: "#4F46E5",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  cardsContainer: { display: "flex", flexWrap: "wrap" },
};

export default Dashboard;