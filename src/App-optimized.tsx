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
import { ColorWalkHome } from './components/ColorWalkHome';
import { ColorTalkHome } from './components/ColorTalkHome';
import { ColorWalkRecord } from './components/ColorWalkRecord';
import { ColorCardCollection } from './components/ColorCardCollection';
import { useAuth } from './hooks/useAuth';
import { useMessages } from './hooks/useMessages';
import { useNotifications } from './hooks/useNotifications';
import { useFriends } from './hooks/useFriends';
import type { Note, User } from './types';
import { detailedColors } from './data/colors';
import type { DetailedColor } from './data/colors';
import { colorCategories } from './data/colors';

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

type ViewMode = 'colortalk' | 'colorwalk' | 'record' | 'collection' | 'startwalk';

function App() {
  const { authState, login, logout } = useAuth();
  const { unreadCount: messageUnreadCount } = useMessages(authState.user?.id);
  const { unreadCount: notificationUnreadCount } = useNotifications(authState.user?.id);
  const { friends } = useFriends(authState.user?.id);

  const [viewMode, setViewMode] = useState<ViewMode>('colortalk');
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [walkColor, setWalkColor] = useState<DetailedColor | null>(null);
  const [subView, setSubView] = useState<'forum' | 'colors' | 'collection'>('forum');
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
      await login(userData);
      setAuthDialogOpen(false);
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleUpdateProfile = (updates: Partial<User>) => {
    console.log('Update profile:', updates);
    alert('个人资料已更新');
  };

  const handleStartWalk = (color: DetailedColor) => {
    setWalkColor(color);
    setViewMode('startwalk');
  };

  const handleConfirmWalk = () => {
    setViewMode('record');
  };

  const handleSaveRecord = (record: any) => {
    console.log('Saving ColorWalk record:', record);
    setViewMode('colorwalk');
    setWalkColor(null);
  };

  const handleWalkColorSelect = (color: DetailedColor) => {
    setWalkColor(color);
  };

  return (
    <div className="min-h-screen bg-background">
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

      {/* ColorTalk 页面 */}
      {viewMode === 'colortalk' && (
        <ColorTalkHome
          notes={notes}
          colors={detailedColors}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
          onCreateNote={handleCreateNote}
          filteredNotes={filteredNotes}
          subView={subView}
          onSubViewChange={setSubView}
        />
      )}

      {/* ColorWalk 页面 */}
      {viewMode === 'colorwalk' && (
        <ColorWalkHome
          colors={detailedColors}
          selectedColor={walkColor}
          onSelectColor={handleWalkColorSelect}
          onStartWalk={handleStartWalk}
        />
      )}

      {/* ColorWalk Record */}
      {viewMode === 'record' && walkColor && (
        <ColorWalkRecord
          color={walkColor}
          onSave={handleSaveRecord}
          onCancel={() => {
            setWalkColor(null);
            setViewMode('colorwalk');
          }}
        />
      )}

      {/* Card Collection */}
      {viewMode === 'collection' && (
        <ColorCardCollection
          cards={detailedColors.map(c => ({
            id: c.id,
            color: c.hex,
            name: c.name,
            rarity: Math.random() > 0.7 ? 'rare' : 'common',
            unlocked: Math.random() > 0.5,
            unlockedAt: Math.random() > 0.5 ? new Date().toISOString() : undefined,
          }))}
        />
      )}

      {/* Start Walk - ColorWalk的确认页面 */}
      {viewMode === 'startwalk' && walkColor && (
        <div className="w-full min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-32 h-32 mx-auto rounded-3xl mb-8 shadow-2xl transition-all duration-300 hover:scale-110" style={{ backgroundColor: walkColor.hex }} />
              <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' }}>
                {walkColor.name}
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-xl mx-auto">
                {walkColor.description}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {walkColor.mood.map((mood, index) => (
                  <div key={index} className="p-4 bg-card rounded-xl border border-border">
                    <p className="text-sm font-medium">{mood}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={handleConfirmWalk}
                  className="gap-2 text-lg px-8 py-6"
                >
                  开始记录
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => {
                    setViewMode('colorwalk');
                    setWalkColor(null);
                  }}
                  className="gap-2 text-lg px-8 py-6"
                >
                  重新选择
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t mt-20 py-8 text-center text-sm text-muted-foreground">
        <p>© 2024 {viewMode === 'colortalk' ? 'ColorTalk' : 'ColorWalk'}. 用颜色记录生活，分享美好。</p>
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
