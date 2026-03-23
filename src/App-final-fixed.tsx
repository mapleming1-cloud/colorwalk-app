import { useState } from 'react';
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
  {
    id: '2',
    color: '#8b5cf6',
    colorName: '紫色',
    title: '紫色黄昏的浪漫',
    description: '黄昏时的紫色天空太美了，这种颜色让我想起梵高的星空。紫色真的很有艺术感。',
    createdAt: new Date().toISOString(),
    likes: 38,
    tags: ['黄昏', '艺术', '紫色'],
    user: {
      id: '2',
      username: 'JP',
      phone: '13800138001',
      phoneVerified: true,
      emailVerified: true,
      mbti: 'INTJ',
      zodiac: '天蝎座',
      createdAt: new Date().toISOString(),
    },
  },
  {
    id: '3',
    color: '#ec4899',
    colorName: '粉色',
    title: '樱花季的粉色浪漫',
    description: '春天到了，樱花盛开，整个世界都被粉色包围。这种温柔的粉色让人心动不已。',
    createdAt: new Date().toISOString(),
    likes: 56,
    tags: ['樱花', '春天', '粉色'],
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

type ViewMode = 'home' | 'forum' | 'explore' | 'feed';

function App() {
  const { authState, login, register, logout } = useAuth();
  const { unreadCount: messageUnreadCount } = useMessages(authState.user?.id);
  const { unreadCount: notificationUnreadCount } = useNotifications(authState.user?.id);
  const { friends } = useFriends(authState.user?.id);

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

  const handleRegister = async (userData: any) => {
    try {
      await register(userData);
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
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent animate-pulse" style={{ fontFamily: 'Georgia, serif' }}>
                ColorTalk
              </h1>
              <p className="text-2xl md:text-3xl text-muted-foreground mb-8" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontWeight: '300' }}>
                颜色论坛
              </p>
              <p className="text-lg text-muted-foreground mb-6 max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
                在颜色的世界里漫步，分享你的心情、音乐、书籍和生活中的美好瞬间
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <span className="px-4 py-2 rounded-full bg-purple-500/10 text-purple-600 border border-purple-500/20" style={{ fontFamily: 'Georgia, serif' }}>
                  分享你喜欢的颜色
                </span>
                <span className="px-4 py-2 rounded-full bg-pink-500/10 text-pink-600 border border-pink-500/20" style={{ fontFamily: 'Georgia, serif' }}>
                  推荐动听的音乐
                </span>
                <span className="px-4 py-2 rounded-full bg-orange-500/10 text-orange-600 border border-orange-500/20" style={{ fontFamily: 'Georgia, serif' }}>
                  记录生活的美好
                </span>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <aside className="lg:col-span-5">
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
                    <p className="text-2xl mb-4" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
                      还没有相关笔记
                    </p>
                    <p className="text-lg" style={{ fontFamily: 'Georgia, serif' }}>
                      成为第一个发布这个颜色主题笔记的人吧！
                    </p>
                  </div>
                )}
              </aside>
            </div>
          </>
        )}

        {viewMode === 'forum' && (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">论坛</h1>
            <div className="text-center py-20 text-muted-foreground">
              <p className="text-lg mb-2">论坛功能开发中...</p>
              <p className="text-sm">敬请期待！</p>
            </div>
          </div>
        )}

        {viewMode === 'explore' && (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">发现</h1>
            <div className="text-center py-20 text-muted-foreground">
              <p className="text-lg mb-2">发现功能开发中...</p>
              <p className="text-sm">敬请期待！</p>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t mt-20 py-8 text-center text-sm text-muted-foreground">
        <p>© 2024 ColorTalk. 用颜色记录生活，分享美好。</p>
      </footer>

      <AuthDialog
        open={authDialogOpen}
        onOpenChange={setAuthDialogOpen}
        onLogin={handleLogin}
        onRegister={handleRegister}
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
        allUsers={authState.isAuthenticated ? [
          {
            id: '1',
            username: 'maple',
            phone: '13800138000',
            phoneVerified: true,
            emailVerified: true,
            mbti: 'ENFP',
            zodiac: '双子座',
            createdAt: new Date().toISOString(),
          },
          {
            id: '2',
            username: 'JP',
            phone: '13800138001',
            phoneVerified: true,
            emailVerified: true,
            mbti: 'INTJ',
            zodiac: '天蝎座',
            createdAt: new Date().toISOString(),
          },
        ] : []}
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
        allUsers={authState.isAuthenticated ? [
          {
            id: '1',
            username: 'maple',
            phone: '13800138000',
            phoneVerified: true,
            emailVerified: true,
            mbti: 'ENFP',
            zodiac: '双子座',
            createdAt: new Date().toISOString(),
          },
          {
            id: '2',
            username: 'JP',
            phone: '13800138001',
            phoneVerified: true,
            emailVerified: true,
            mbti: 'INTJ',
            zodiac: '天蝎座',
            createdAt: new Date().toISOString(),
          },
        ] : []}
      />
    </div>
  );
}

export default App;