import { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { readStorage, writeStorage } from '../utils/storage';

const NOTES_KEY = 'gta-travel-notes';

export default function TravelNotes() {
  const [notes, setNotes] = useState(() => readStorage(NOTES_KEY, []));
  const [query, setQuery] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => writeStorage(NOTES_KEY, notes), [notes]);

  const filteredNotes = useMemo(
    () => notes.filter((note) => `${note.title} ${note.body}`.toLowerCase().includes(query.toLowerCase())),
    [notes, query]
  );

  const saveNote = () => {
    if (!title.trim() || !body.trim()) {
      return;
    }

    setNotes([
      { id: crypto.randomUUID(), title: title.trim(), body: body.trim(), createdAt: new Date().toISOString().slice(0, 10) },
      ...notes
    ]);
    setTitle('');
    setBody('');
  };

  const editNote = (noteId) => {
    const note = notes.find((item) => item.id === noteId);
    const updatedTitle = window.prompt('Edit title', note?.title ?? '');
    const updatedBody = window.prompt('Edit note', note?.body ?? '');
    if (!updatedTitle?.trim() || !updatedBody?.trim()) {
      return;
    }

    setNotes(notes.map((item) => (item.id === noteId ? { ...item, title: updatedTitle.trim(), body: updatedBody.trim() } : item)));
  };

  const deleteNote = (noteId) => setNotes(notes.filter((note) => note.id !== noteId));

  return (
    <div className="container-xxl">
      <SectionHeader
        eyebrow="Travel Notes"
        title="Keep bookings and reminders organized"
        description="Store hotel details, emergency contacts, and trip reminders with fast search and local storage persistence."
      />

      <div className="control-card p-4 mb-4">
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label fw-semibold">Title</label>
            <input className="form-control" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Hotel booking" />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Note</label>
            <input className="form-control" value={body} onChange={(event) => setBody(event.target.value)} placeholder="Check-in at 3 PM, airport pickup confirmed" />
          </div>
          <div className="col-md-2 d-grid">
            <button className="btn btn-primary h-100" onClick={saveNote}>Add Note</button>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <input className="form-control form-control-lg" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search notes" />
      </div>

      <div className="row g-4">
        {filteredNotes.length === 0 ? <div className="col-12"><div className="alert alert-info mb-0">No notes match your search.</div></div> : null}
        {filteredNotes.map((note) => (
          <div className="col-md-6 col-xl-4" key={note.id}>
            <div className="glass-card p-4 h-100">
              <div className="text-muted small fw-bold text-uppercase">{note.createdAt}</div>
              <h3 className="mt-2">{note.title}</h3>
              <p className="text-muted">{note.body}</p>
              <div className="d-flex gap-2">
                <button className="btn btn-outline-secondary" onClick={() => editNote(note.id)}>Edit</button>
                <button className="btn btn-outline-danger" onClick={() => deleteNote(note.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
