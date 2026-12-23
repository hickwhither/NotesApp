import { noteRepository } from '../repositories/noteRepository.js';

class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

function validateNoteInput(title, content) {
  if (!title?.trim() || !content?.trim()) {
    throw new AppError('Please provide both title and content.', 400);
  }
  return {
    title: title.trim(),
    content: content.trim(),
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
    return noteRepository.update(id, validData);
  },

  async deleteNote(id) {
    await noteRepository.remove(id);
    return { message: 'Note deleted successfully.' };
  },
};
