import { supabase } from '../config/supabase.js';

export const noteRepository = {
  async findAll() {
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  async create({ title, content }) {
    const { data, error } = await supabase
      .from('notes')
      .insert([{ title, content }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id, { title, content }) {
    const { data, error } = await supabase
      .from('notes')
      .update({ title, content })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async remove(id) {
    const { error } = await supabase
      .from('notes')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};
