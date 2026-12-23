export default function NoteForm({
  title,
  content,
  onTitleChange,
  onContentChange,
  onSubmit,
}) {
  return (
    <div className="card bg-base-100 shadow-sm mb-6">
      <div className="card-body">
        <h2 className="card-title text-lg font-bold mb-2">Create a Note</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-xs uppercase tracking-wider opacity-70">
              Title
            </legend>
            <input
              type="text"
              className="input input-bordered w-full input-lg"
              placeholder="Enter note title..."
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
            />
          </fieldset>

          <fieldset className="fieldset">
            <div className="flex justify-between items-center">
              <legend className="fieldset-legend text-xs uppercase tracking-wider opacity-70">
                Content
              </legend>
              <span
                className={`badge badge-sm ${
                  content.length >= 950 ? 'badge-warning' : 'badge-ghost'
                }`}
              >
                {content.length}/1000
              </span>
            </div>
            <textarea
              rows="4"
              maxLength={1000}
              className="textarea textarea-bordered w-full"
              placeholder="Write your note here..."
              value={content}
              onChange={(e) => onContentChange(e.target.value)}
            />
          </fieldset>

          <div className="card-actions">
            <button type="submit" className="btn btn-primary">
              Add Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
