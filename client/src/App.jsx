import { useState } from 'react';
import { useNotes } from './hooks/useNotes';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';

export default function App() {
  const { notes, loading, error, saveNote, deleteNote } = useNotes();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await saveNote(editingId, { title, content });
    if (ok) {
      setEditingId(null);
      setTitle('');
      setContent('');
    }
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container" style={{ maxWidth: '860px' }}>
        <h1 className="text-center fw-bold mb-4">SERN Notes App</h1>

        <NoteForm
          title={title}
          content={content}
          editingId={editingId}
          onTitleChange={setTitle}
          onContentChange={setContent}
          onSubmit={handleSubmit}
          onCancel={handleCancelEdit}
        />

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <NoteList
          notes={notes}
          loading={loading}
          onEdit={handleEdit}
          onDelete={deleteNote}
        />
      </div>
    </div>
  );
}
