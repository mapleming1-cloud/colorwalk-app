import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { NoteCard } from './components/NoteCard';
import { CreateNoteDialog } from './components/CreateNoteDialog';
import { UserProfileDialog } from './components/UserProfileDialog';
import { AuthDialog } from './components/AuthDialog';
import { MessagesDialog } from './components/MessagesDialog';
import { NotificationsDialog } from './components/NotificationsDialog';
import { FriendsDialog } from './components/FriendsDialog';
import type { Note, User } from './types';
import { useAuth } from './hooks/useAuth';
import { useMessages } from './hooks/useMessages';
import { useNotifications } from './hooks/useNotifications';
import { useFriends } from './hooks/useFriends';

const mockNotes: Note[] = [
  {
    id: '1',
    color: '#3b82f6',
    colorName: '蓝色',
    title: '测试笔记',
    description: '这是一个测试笔记',
    images: [],
    createdAt: new Date().toISOString(),
    likes: 0,
    tags: [],
    user: {
      id: '1',
      username: 'test',
      phone: '123456',
      phoneVerified: true,
      emailVerified: true,
      createdAt: new Date().toISOString(),
    },
  },
];

function App() {
  const { authState, login, logout } = useAuth();
  const { unreadCount: messageUnreadCount } = useMessages(authState.user?.id);
  const { unreadCount: notificationUnreadCount } = useNotifications(authState.user?.id);
  const { friends } = useFriends(authState.user?.id);

  const [viewMode, setViewMode] = useState<'home'>('home');
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [messagesDialogOpen, setMessagesDialogOpen] = useState(false);
  const [notificationsDialogOpen, setNotificationsDialogOpen] = useState(false);
  const [friendsDialogOpen, setFriendsDialogOpen] = useState(false);
  const [userProfileDialogOpen, setUserProfileDialogOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Navigation
        isAuthenticated={authState.isAuthenticated}
        unreadNotificationCount={notificationUnreadCount}
        unreadMessageCount={messageUnreadCount}
        onOpenAuth={() => setAuthDialogOpen(true)}
        onOpenNotifications={() => setNotificationsDialogOpen(true)}
        onOpenMessages={() => setMessagesDialogOpen(true)}
        onOpenProfile={() => setUserProfileDialogOpen(true)}
        onOpenFriends={() => setFriendsDialogOpen(true)}
        viewMode={viewMode}
        onViewChange={setViewMode}
        onLogout={logout}
        currentUser={authState.user}
      />
      
      <main className="container mx-auto px-4 py-8">
        <h1>测试页面</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;