import "./App.css"
import { useState } from 'react';
import { useNotes } from './hooks/useNotes';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';

export default function App() {
  const { notes, loading, error, apiHealthy, saveNote, deleteNote } = useNotes();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();
    const ok = await saveNote(null, { title, content });
    if (ok) {
      setTitle('');
      setContent('');
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex flex-col">
      <div className="navbar bg-base-100 shadow-sm border-b border-base-300 mb-6">
        <div className="max-w-4xl w-full mx-auto px-4 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tight">NotesApp</span>
          <span
            className={`badge badge-lg ${
              apiHealthy === null
                ? 'badge-neutral'
                : apiHealthy
                  ? 'badge-success'
                  : 'badge-error'
            }`}
          >
            {apiHealthy === null
              ? 'API: Checking...'
              : apiHealthy
                ? 'API: Online'
                : 'API: Offline'}
          </span>
        </div>
      </div>

      <main className="max-w-4xl w-full mx-auto px-4 pb-12 flex-1">
        <NoteForm
          title={title}
          content={content}
          onTitleChange={setTitle}
          onContentChange={setContent}
          onSubmit={handleCreate}
        />

        {error && (
          <div role="alert" className="alert alert-error mb-6 shadow-sm">
            <span>{error}</span>
          </div>
        )}

        <NoteList
          notes={notes}
          loading={loading}
          onUpdate={(id, data) => saveNote(id, data)}
          onDelete={deleteNote}
        />
      </main>
    </div>
  );
}
