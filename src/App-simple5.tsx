import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { NoteCard } from './components/NoteCard';
import { CreateNoteDialog } from './components/CreateNoteDialog';
import { UserProfileDialog } from './components/UserProfileDialog';
import { AuthDialog } from './components/AuthDialog';
import { MessagesDialog } from './components/MessagesDialog';
import { NotificationsDialog } from './components/NotificationsDialog';
import { FriendsDialog } from './components/FriendsDialog';
import { ColorWalkFeed } from './components/ColorWalkFeed';
import { useAuth } from './hooks/useAuth';
import { useMessages } from './hooks/useMessages';
import { useNotifications } from './hooks/useNotifications';
import { useHoverDelay } from './hooks/useHoverDelay';
import { useFriends } from './hooks/useFriends';
import type { Note } from './types';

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
  const {
    friends,
    getFriends,
  } = useFriends(authState.user?.id);

  const [viewMode, setViewMode] = useState<'home' | 'feed'>('feed');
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
        {viewMode === 'feed' && (
          <>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">ColorWalk</h1>
            <ColorWalkFeed
              notes={notes}
              currentUser={authState.user}
              onLike={(noteId) => {
                const updatedNotes = notes.map(note =>
                  note.id === noteId
                    ? { ...note, likes: note.likes + 1 }
                    : note
                );
                setNotes(updatedNotes);
              }}
              onComment={(noteId, comment) => {
                console.log('Comment:', noteId, comment);
              }}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;