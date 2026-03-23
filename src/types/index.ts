export interface User {
  id: string;
  firstName?: string;
  lastName?: string;
  username: string;
  phone: string;
  phoneVerified: boolean;
  email?: string;
  emailVerified: boolean;
  mbti?: string;
  zodiac?: string;
  avatar?: string;
  bio?: string;
  createdAt: string;
}

export interface Note {
  id: string;
  color: string;
  colorName: string;
  title: string;
  description: string;
  images: string[];
  music?: string;
  book?: string;
  user: User;
  createdAt: string;
  likes: number;
  tags: string[];
}

export interface ColorTheme {
  id: string;
  color: string;
  name: string;
  hex: string;
  noteCount: number;
}

export interface DetailedColor {
  id: string;
  color: string;
  name: string;
  hex: string;
  noteCount: number;
  description: string;
  imageKeywords: string[];
  mood: string[];
}

export interface Message {
  id: string;
  fromUserId: string;
  toUserId: string;
  content: string;
  createdAt: string;
  read: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'message' | 'like' | 'follow' | 'mention' | 'system';
  title: string;
  content: string;
  relatedUserId?: string;
  relatedNoteId?: string;
  createdAt: string;
  read: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token?: string;
}
