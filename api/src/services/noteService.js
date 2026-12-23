import { noteRepository } from '../repositories/noteRepository.js';

class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

function validateNoteInput(title, content) {
  if (typeof title !== 'string' || !title.trim()) {
    throw new AppError('Title is required.', 400);
  }
  if (typeof content !== 'string' || !content.trim()) {
    throw new AppError('Content is required.', 400);
  }
  const trimmedContent = content.trim();
  if (trimmedContent.length > 1000) {
    throw new AppError('Content must be at most 1000 characters.', 400);
  }
  return {
    title: title.trim(),
    content: trimmedContent,
  };
}

export const noteService = {
  async getAllNotes() {
    return noteRepository.findAll();
  },

  async createNote(title, content) {
    const validData = validateNoteInput(title, content);
    return noteRepository.create(validData);
  },

  async updateNote(id, title, content) {
    const validData = validateNoteInput(title, content);
    const updated = noteRepository.update(id, validData);
    if (!updated) {
      throw new AppError('Note not found.', 404);
    }
    return updated;
  },

  async deleteNote(id) {
    const deleted = noteRepository.remove(id);
    if (!deleted) {
      throw new AppError('Note not found.', 404);
    }
    return { message: 'Note deleted successfully.' };
  },
};
