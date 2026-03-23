export interface User {
  id: string;
  username: string;
  phone: string;
  phoneVerified: boolean;
  email?: string;
  emailVerified?: boolean;
  firstName?: string;
  lastName?: string;
  password?: string;
  avatar?: string;
  bio?: string;
  mbti?: string;
  zodiac?: string;
  createdAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token?: string;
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
  type?: 'normal' | 'music' | 'color-card';
}

export interface Message {
  id: string;
  fromUserId: string;
  toUserId: string;
  content: string;
  read: boolean;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'message' | 'like' | 'follow' | 'mention' | 'system';
  title: string;
  content: string;
  read: boolean;
  createdAt: string;
}

export interface FriendRequest {
  id: string;
  fromUserId: string;
  toUserId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface Friendship {
  id: string;
  user1Id: string;
  user2Id: string;
  status: 'active' | 'blocked';
  createdAt: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  author: User;
  likes: number;
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: User;
  content: string;
  likes: number;
  createdAt: string;
}
