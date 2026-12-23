export default function NoteForm({
  title,
  content,
  editingId,
  onTitleChange,
  onContentChange,
  onSubmit,
  onCancel,
}) {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter note title..."
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center">
              <label className="form-label fw-semibold mb-1">Content</label>
              <small className="text-muted">{content.length}/1000</small>
            </div>
            <textarea
              rows="4"
              maxLength={1000}
              className="form-control"
              placeholder="Enter note content..."
              value={content}
              onChange={(e) => onContentChange(e.target.value)}
            />
          </div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Note' : 'Add Note'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
