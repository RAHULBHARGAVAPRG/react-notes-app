import { useState } from 'react';

function NoteForm({ addNote }) {

    const [text, setText] = useState("");

    function handleSubmit() {
        if (text.trim() === "") return;

        addNote(text);
        setText("");
    }

    return (
        <div>
            <input
                type="text"
                placeholder="Write your note..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button onClick={handleSubmit}>
                Add Note
            </button>
        </div>
    );
}

export default NoteForm;