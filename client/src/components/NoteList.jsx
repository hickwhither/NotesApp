import NoteCard from './NoteCard';

export default function NoteList({ notes, loading, onUpdate, onDelete }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-3">
        <span className="loading loading-spinner loading-lg text-primary" />
        <p className="text-base-content/60 text-sm">Loading notes...</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body items-center text-center py-12">
          <h3 className="font-semibold text-base">No notes yet</h3>
          <p className="text-base-content/60 text-sm">
            Add your first note using the form above.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section>
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-bold">Your Notes</h2>
        <span className="badge badge-neutral badge-sm">{notes.length}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}
