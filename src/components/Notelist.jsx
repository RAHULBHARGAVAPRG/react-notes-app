function NoteList({ notes, deleteNote }) {

    return (
        <div>
            <h2>My Notes</h2>

            {notes.map((note, index) => (
                <div className="note" key={index}>
                    <p>{note}</p>

                    <button onClick={() => deleteNote(index)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default NoteList;