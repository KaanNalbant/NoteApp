import React, { useState, useEffect } from 'react';
import './App.css';

const COLORS = [
  '#f06292', // pink
  '#ba68c8', // purple
  '#ffd54f', // yellow
  '#4fc3f7', // blue
  '#aed581'  // green (selected color in image)
];

function App() {
  const [noteText, setNoteText] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[4]);
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [searchFilter, setSearchFilter] = useState('');

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (noteText.trim()) {
      const newNote = {
        id: Date.now(),
        text: noteText,
        color: selectedColor
      };
      setNotes([newNote, ...notes]);
      setNoteText('');
    }
  };

  const filteredNotes = notes.filter(note =>
    note.text.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">NotesApp</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search..."
          value={searchFilter}
          onChange={(e) => setSearchFilter(e.target.value)}
        />
      </div>

      <div className="editor-card">
        <textarea
          placeholder="Enter your note here..."
          className="note-textarea"
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
        />
        <div className="editor-footer">
          <div className="color-picker">
            {COLORS.map(color => (
              <div
                key={color}
                className={`color-dot ${selectedColor === color ? 'selected' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
              >
                {selectedColor === color && (
                  <svg viewBox="0 0 24 24" className="check-icon">
                    <path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  </svg>
                )}
              </div>
            ))}
          </div>
          <button className="add-btn" onClick={addNote}>ADD</button>
        </div>
      </div>

      <div className="notes-list">
        {filteredNotes.map(note => (
          <div
            key={note.id}
            className="note-item"
            style={{ backgroundColor: note.color }}
          >
            {note.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
