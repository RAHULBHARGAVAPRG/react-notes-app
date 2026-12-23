import './App.css';
import { useState } from 'react';
import Noteform from './components/Noteform';
import Notelist from './components/Notelist';

function App() {

    const [notes, setNotes] = useState([]);

    function addNote(note) {
        setNotes([...notes, note]);
    }

    function deleteNote(index) {
        setNotes(notes.filter((_, i) => i !== index));
    }

    return (
        <div className="container">
            <h1>My Notes App</h1>

            <Noteform addNote={addNote} />

            <Notelist
                notes={notes}
                deleteNote={deleteNote}
            />
        </div>
    );
}

export default App;