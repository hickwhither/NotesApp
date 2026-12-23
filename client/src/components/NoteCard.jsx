import { useState } from 'react';

export default function NoteCard({ note, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);

  const handleStartEdit = () => {
    setEditTitle(note.title);
    setEditContent(note.content);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const ok = await onUpdate(note.id, { title: editTitle, content: editContent });
    if (ok) {
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className="card bg-base-100 shadow-sm border-2 border-primary/50 h-full">
        <form onSubmit={handleSave} className="card-body justify-between">
          <div className="space-y-2">
            <input
              type="text"
              className="input input-bordered input-sm w-full font-semibold"
              placeholder="Note title..."
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <textarea
              rows="4"
              maxLength={1000}
              className="textarea textarea-bordered textarea-sm w-full"
              placeholder="Note content..."
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
            />
            <div className="text-right">
              <span className="text-xs text-base-content/50">
                {editContent.length}/1000
              </span>
            </div>
          </div>
          <div className="card-actions justify-end pt-2">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              Save
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="card bg-base-100 shadow-sm h-full">
      <div className="card-body justify-between">
        <div>
          <h3 className="card-title text-base font-semibold mb-2">{note.title}</h3>
          <p className="text-sm text-base-content/75 whitespace-pre-wrap">
            {note.content}
          </p>
        </div>
        <div className="card-actions justify-between items-center pt-4">
          <span className="text-xs text-base-content/50">
            {new Date(note.created_at).toLocaleDateString()}
          </span>
          <div className="flex gap-2">
            <button
              className="btn btn-outline btn-primary btn-xs"
              onClick={handleStartEdit}
            >
              Edit
            </button>
            <button
              className="btn btn-outline btn-error btn-xs"
              onClick={() => onDelete(note.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
