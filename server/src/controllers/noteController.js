import { noteService } from '../services/noteService.js';

export const noteController = {
  async getAll(req, res, next) {
    try {
      const notes = await noteService.getAllNotes();
      res.json(notes);
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const { title, content } = req.body;
      const note = await noteService.createNote(title, content);
      res.status(201).json(note);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { title, content } = req.body;
      const note = await noteService.updateNote(id, title, content);
      res.json(note);
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const { id } = req.params;
      const result = await noteService.deleteNote(id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
};
