import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { NoteCard } from './components/NoteCard';
import { CreateNoteDialog } from './components/CreateNoteDialog';
import { UserProfileDialog } from './components/UserProfileDialog';
import { AuthDialog } from './components/AuthDialog';
import { MessagesDialog } from './components/MessagesDialog';
import { NotificationsDialog } from './components/NotificationsDialog';
import { FriendsDialog } from './components/FriendsDialog';
import { ColorTalkMain } from './components/ColorTalkMain';
import { ColorWalkHome } from './components/ColorWalkHome';
import { useAuth } from './hooks/useAuth';
import { useMessages } from './hooks/useMessages';
import { useNotifications } from './hooks/useNotifications';
import { useFriends } from './hooks/useFriends';
import type { Note, User } from './types';
import { detailedColors } from './data/colors';

const mockNotes: Note[] = [
  // 普通笔记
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
    type: 'normal',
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
    images: [],
    createdAt: new Date().toISOString(),
    likes: 38,
    tags: ['黄昏', '艺术', '紫色'],
    type: 'normal',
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
    images: [],
    createdAt: new Date().toISOString(),
    likes: 56,
    tags: ['樱花', '春天', '粉色'],
    type: 'normal',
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
  // 音乐笔记
  {
    id: '4',
    color: '#3b82f6',
    colorName: '蓝色',
    title: '蓝色忧郁的夜晚',
    description: '听着《Vincent》这首歌，仿佛置身于梵高的星空下。蓝色的旋律治愈着孤独的心灵。',
    music: 'Vincent - Don McLean',
    images: [],
    createdAt: new Date().toISOString(),
    likes: 89,
    tags: ['音乐', '治愈', '夜晚', '蓝色'],
    type: 'music',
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
    id: '5',
    color: '#ff6b6b',
    colorName: '红色',
    title: '激情的红色摇滚',
    description: 'Linkin Park 的《Numb》让我想起青春期的热血和叛逆。红色代表着激情和能量。',
    music: 'Numb - Linkin Park',
    images: [],
    createdAt: new Date().toISOString(),
    likes: 127,
    tags: ['音乐', '摇滚', '青春', '红色'],
    type: 'music',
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
    id: '6',
    color: '#a8e6cf',
    colorName: '绿色',
    title: '森林里的轻音乐',
    description: '班得瑞的《Mystica》就像走进清晨的森林，绿色代表着平静和希望。',
    music: 'Mystica - Bandari',
    images: [],
    createdAt: new Date().toISOString(),
    likes: 75,
    tags: ['音乐', '放松', '自然', '绿色'],
    type: 'music',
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
    id: '7',
    color: '#ffd93d',
    colorName: '黄色',
    title: '阳光般的快乐旋律',
    description: 'Coldplay 的《Yellow》像温暖的阳光照进心里。黄色代表着希望和快乐。',
    music: 'Yellow - Coldplay',
    images: [],
    createdAt: new Date().toISOString(),
    likes: 156,
    tags: ['音乐', '快乐', '阳光', '黄色'],
    type: 'music',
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
    id: '8',
    color: '#6bcb77',
    colorName: '绿色',
    title: '工作时的轻音乐',
    description: 'Ludovico Einaudi 的《Experience》非常适合专注工作时听。绿色的宁静让人心流状态。',
    music: 'Experience - Ludovico Einaudi',
    images: [],
    createdAt: new Date().toISOString(),
    likes: 98,
    tags: ['音乐', '工作', '专注', '绿色'],
    type: 'music',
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

type ViewMode = 'colortalk' | 'colorwalk' | 'record' | 'collection';

function App() {
  try {
    const { authState, login, register, logout } = useAuth();
    const { unreadCount: messageUnreadCount } = useMessages(authState.user?.id);
    const { unreadCount: notificationUnreadCount } = useNotifications(authState.user?.id);
    const { friends } = useFriends(authState.user?.id);

    const [viewMode, setViewMode] = useState<ViewMode>('colortalk');
    const [subView, setSubView] = useState<'feed' | 'music' | 'palette' | 'collection'>('feed');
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
          subView={viewMode === 'colortalk' ? subView : undefined}
          onViewChange={(mode) => {
            setViewMode(mode);
            if (mode === 'colortalk') setSubView('feed');
          }}
          onSubViewChange={setSubView}
          onLogout={logout}
          currentUser={authState.user}
        />

        <main className="min-h-screen">
          {/* ColorTalk 主界面 */}
          {viewMode === 'colortalk' && (
            <ColorTalkMain
              notes={notes}
              colors={detailedColors}
              onCreateNote={handleCreateNote}
              currentUser={authState.user}
              subView={subView}
              onSubViewChange={setSubView}
            />
          )}

          {/* ColorWalk 主界面 */}
          {viewMode === 'colorwalk' && (
            <ColorWalkHome
              colors={detailedColors}
              selectedColor={selectedColor ? detailedColors.find(c => c.hex === selectedColor) || null : null}
              onSelectColor={(color) => setSelectedColor(color.hex)}
              onStartWalk={(color) => {
                setSelectedColor(color.hex);
                setViewMode('record');
              }}
            />
          )}

          {/* ColorWalk 记录界面 */}
          {viewMode === 'record' && (
            <div className="container mx-auto px-4 py-8">
              <div className="text-center py-20 text-muted-foreground">
                <h1 className="text-3xl font-bold mb-4">记录你的漫步</h1>
                <p className="text-lg mb-2">记录功能开发中...</p>
                <p className="text-sm">敬请期待！</p>
              </div>
            </div>
          )}

          {/* 色卡收藏 */}
          {viewMode === 'collection' && (
            <div className="container mx-auto px-4 py-8">
              <div className="text-center py-20 text-muted-foreground">
                <h1 className="text-3xl font-bold mb-4">色卡收藏</h1>
                <p className="text-lg mb-2">色卡功能开发中...</p>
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
  } catch (error) {
    console.error('App error:', error);
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h1>应用程序出错</h1>
        <pre>{String(error)}</pre>
      </div>
    );
  }
}

export default App;
