import { useEffect, useState } from "react";
import API from "./services/api";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes");
      setNotes(res.data.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const loadNotes = async () => {
      await fetchNotes();
    };

    loadNotes();
  }, []);
  
  const addNote = async () => {
    try {
      await API.post("/notes", {
        title,
        content,
      });

      setTitle("");
      setContent("");

      fetchNotes();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Notes App</h1>

      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          marginBottom: "10px",
          display: "block",
        }}
      />

      <textarea
        placeholder="Enter content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{
          width: "300px",
          height: "100px",
          padding: "10px",
          marginBottom: "10px",
          display: "block",
        }}
      />

      <button onClick={addNote}>Add Note</button>

      <hr />

      {notes.map((note) => (
        <div
          key={note.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <h3>{note.title}</h3>
          <p>{note.content}</p>
        </div>
      ))}
    </div>
  );
}

export default App;