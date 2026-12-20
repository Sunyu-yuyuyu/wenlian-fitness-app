export type Draft = {
  title: string;
  content: string;
  photo: string;
  tags: string[];
  isPublic: boolean;
};

export type Note = Draft & {
  id: string;
  date: string;
  mine: boolean;
  author: string;
  liked: boolean;
  likes: number;
  comments: string[];
};

export type Journal = {
  notes: Note[];
  signedIn: boolean;
};

export type NoteStore = {
  load: () => Promise<Journal>;
  save: (draft: Draft, id?: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
  like: (note: Note) => Promise<void>;
  comment?: (id: string, text: string) => Promise<void>;
  login?: (email: string, password: string) => Promise<void>;
  logout?: () => Promise<void>;
  subscribe?: (reset: () => void) => () => void;
};
