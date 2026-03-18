const API_URL = "http://localhost:5000";

export const fetchNotes = async () => {
  const res = await fetch(`${API_URL}/notes`);
  if (!res.ok) throw new Error("Impossible de récupérer les notes");
  return res.json();
};

export const addNote = async (note) => {
  const res = await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note),
  });
  if (!res.ok) throw new Error("Impossible d'ajouter la note");
  return res.json();
};

export const deleteNote = async (id) => {
  const res = await fetch(`${API_URL}/notes/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Impossible de supprimer la note");
  return res.json();
};