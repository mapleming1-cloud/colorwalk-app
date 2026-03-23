import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { ColorPalette } from './components/ColorPalette';
import { NoteCard } from './components/NoteCard';
import { CreateNoteDialog } from './components/CreateNoteDialog';
import { UserProfileDialog } from './components/UserProfileDialog';
import { AuthDialog } from './components/AuthDialog';
import { MessagesDialog } from './components/MessagesDialog';
import { NotificationsDialog } from './components/NotificationsDialog';
import { FriendsDialog } from './components/FriendsDialog';
import { useAuth } from './hooks/useAuth';
import { useMessages } from './hooks/useMessages';
import { useNotifications } from './hooks/useNotifications';
import { useFriends } from './hooks/useFriends';
import type { Note, User } from './types';
import { detailedColors } from './data/colors';

const mockNotes: Note[] = [
  {
    id: '1',
    color: '#3b82f6',
    colorName: '蓝色',
    title: '海边的蓝色记忆',
    description: '今天去了海边，看到了最美的大海，蓝色真的很治愈。听着海浪声，感觉整个人都放松了。',
    images: [],
    createdAt: new Date().toISOString(),
    likes: 42,
    tags: ['海边', '治愈', '蓝色'],
    user: {
      id: '1',
      username: 'maple',
      phone: '13800138000',
      phoneVerified: true,
      emailVerified: true,
      mbti: 'ENFP',
      zodiac: '双子座',
      createdAt: new Date().toISOString(),
    },
  },
];

type ViewMode = 'home' | 'feed';

function App() {
  const { authState, login, logout } = useAuth();
  const { unreadCount: messageUnreadCount } = useMessages(authState.user?.id);
  const { unreadCount: notificationUnreadCount } = useNotifications(authState.user?.id);
  const {
    friends,
    getFriends,
  } = useFriends(authState.user?.id);

  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [messagesDialogOpen, setMessagesDialogOpen] = useState(false);
  const [notificationsDialogOpen, setNotificationsDialogOpen] = useState(false);
  const [friendsDialogOpen, setFriendsDialogOpen] = useState(false);
  const [userProfileDialogOpen, setUserProfileDialogOpen] = useState(false);

  const filteredNotes = selectedColor
    ? notes.filter(note => note.color === selectedColor)
    : notes;

  const handleCreateNote = (noteData: any) => {
    if (!authState.user) {
      alert('请先登录');
      return;
    }

    const newNote: Note = {
      id: String(notes.length + 1),
      ...noteData,
      user: authState.user,
    };
    setNotes([newNote, ...notes]);
  };

  const handleLogin = async (credentials: any) => {
    try {
      await login(credentials);
      setAuthDialogOpen(false);
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleUpdateProfile = (updates: Partial<User>) => {
    console.log('Update profile:', updates);
    alert('个人资料已更新');
  };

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
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">ColorWalk</h1>
            <div className="text-center py-20 text-muted-foreground">
              <p>ColorWalk功能开发中...</p>
            </div>
          </div>
        )}

        {viewMode === 'home' && (
          <>
            <section className="text-center py-16 mb-12">
              <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'Georgia, serif' }}>
                ColorTalk
              </h1>
              <p className="text-2xl md:text-3xl text-muted-foreground mb-8">
                颜色论坛
              </p>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
              <div>
                <div className="mb-8 flex justify-end">
                  <CreateNoteDialog
                    colors={detailedColors}
                    onCreateNote={handleCreateNote}
                  />
                </div>

                <div className="mb-8">
                  <ColorPalette
                    colors={detailedColors}
                    selectedColor={selectedColor}
                    onSelectColor={setSelectedColor}
                    onColorHover={() => console.log('hover')}
                  />
                </div>

                {filteredNotes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredNotes.map((note) => (
                      <NoteCard key={note.id} note={note} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 text-muted-foreground">
                    <p>还没有相关笔记</p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </main>

      <AuthDialog
        open={authDialogOpen}
        onOpenChange={setAuthDialogOpen}
        onLogin={handleLogin}
        onRegister={handleLogin}
      />
      <UserProfileDialog
        open={userProfileDialogOpen}
        onOpenChange={setUserProfileDialogOpen}
        currentUser={authState.user}
        onUpdate={handleUpdateProfile}
      />
      <MessagesDialog
        open={messagesDialogOpen}
        onOpenChange={setMessagesDialogOpen}
        currentUserId={authState.user?.id}
        allUsers={[]}
      />
      <NotificationsDialog
        open={notificationsDialogOpen}
        onOpenChange={setNotificationsDialogOpen}
        userId={authState.user?.id}
      />
      <FriendsDialog
        open={friendsDialogOpen}
        onOpenChange={setFriendsDialogOpen}
        currentUserId={authState.user?.id}
        allUsers={[]}
      />
    </div>
  );
}

export default App;