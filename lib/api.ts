import axios from "axios";
import type { Note, NoteFormData } from "../types/note";

interface ResponseAPI {
  notes: Note[];
  totalPages: number;
}

interface OptionsAPI {
  params: {
    search: string;
    page: number;
    perPage: number;
  };
}

axios.defaults.baseURL = "https://notehub-public.goit.study/api";

// Debug: Log token status (only in development)
if (process.env.NODE_ENV === 'development') {
  console.log('Token exists:', !!process.env.NEXT_PUBLIC_NOTEHUB_TOKEN);
  console.log('Token length:', process.env.NEXT_PUBLIC_NOTEHUB_TOKEN?.length || 0);
}

axios.defaults.headers.common["Authorization"] = `Bearer ${
  process.env.NEXT_PUBLIC_NOTEHUB_TOKEN
}`;

export async function fetchNotes(searchWord: string, page: number) {
  const options: OptionsAPI = {
    params: {
      search: searchWord,
      page: page,
      perPage: 12,
    },
  };

  try {
    const res = await axios.get<ResponseAPI>("/notes", options);
    return res.data;
  } catch (error: any) {
    console.error('Error fetching notes:', error.response?.data || error.message);
    throw error;
  }
}

export async function fetchNoteById(id: string) {
  try {
    const res = await axios.get<Note>(`/notes/${id}`);
    return res.data;
  } catch (error: any) {
    console.error('Error fetching note by ID:', error.response?.data || error.message);
    throw error;
  }
}

export async function createNote(data: NoteFormData) {
  try {
    const res = await axios.post<Note>("/notes", data);
    return res.data;
  } catch (error: any) {
    console.error('Error creating note:', error.response?.data || error.message);
    throw error;
  }
}

export async function deleteNote(id: string) {
  try {
    const res = await axios.delete<Note>(`/notes/${id}`);
    return res.data;
  } catch (error: any) {
    console.error('Error deleting note:', error.response?.data || error.message);
    throw error;
  }
}
