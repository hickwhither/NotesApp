import { db } from '../config/database.js';

export const noteRepository = {
  findAll() {
    return db
      .prepare('SELECT * FROM notes ORDER BY created_at DESC, id DESC')
      .all();
  },

  create({ title, content }) {
    const info = db
      .prepare('INSERT INTO notes (title, content) VALUES (?, ?)')
      .run(title, content);

    return db
      .prepare('SELECT * FROM notes WHERE id = ?')
      .get(info.lastInsertRowid);
  },

  update(id, { title, content }) {
    db.prepare('UPDATE notes SET title = ?, content = ? WHERE id = ?').run(
      title,
      content,
      id
    );

    return db.prepare('SELECT * FROM notes WHERE id = ?').get(id);
  },

  remove(id) {
    const info = db.prepare('DELETE FROM notes WHERE id = ?').run(id);
    return info.changes > 0;
  },
};
