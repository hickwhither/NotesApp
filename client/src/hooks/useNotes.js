import { useCallback, useEffect, useState } from 'react';
import { noteApi } from '../api/noteApi';

export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await noteApi.getAll();
      setNotes(data);
    } catch (err) {
      setError('Failed to load notes.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const saveNote = async (editingId, { title, content }) => {
    if (!title.trim()) {
      setError('Title is required.');
      return false;
    }
    if (!content.trim()) {
      setError('Content is required.');
      return false;
    }
    if (content.trim().length > 1000) {
      setError('Content must be at most 1000 characters.');
      return false;
    }

    setError('');
    try {
      if (editingId) {
        const updated = await noteApi.update(editingId, { title, content });
        setNotes((prev) => prev.map((n) => (n.id === editingId ? updated : n)));
      } else {
        const created = await noteApi.create({ title, content });
        setNotes((prev) => [created, ...prev]);
      }
      return true;
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save note. Please check the server.');
      console.error(err);
      return false;
    }
  };

  const deleteNote = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;
    setError('');
    try {
      await noteApi.remove(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      setError('Failed to delete note.');
      console.error(err);
    }
  };

  return {
    notes,
    loading,
    error,
    saveNote,
    deleteNote,
  };
}
