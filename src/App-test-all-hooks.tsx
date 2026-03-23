import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { ColorPalette } from './components/ColorPalette';
import { NoteCard } from './components/NoteCard';
import { CreateNoteDialog } from './components/CreateNoteDialog';
import { useAuth } from './hooks/useAuth';
import { useMessages } from './hooks/useMessages';
import { useNotifications } from './hooks/useNotifications';
import { useFriends } from './hooks/useFriends';
import type { Note } from './types';
import { detailedColors } from './data/colors';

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
  
  const [viewMode, setViewMode] = useState<'home' | 'feed'>('home');
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);

  const filteredNotes = selectedColor
    ? notes.filter(note => note.color === selectedColor)
    : notes;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Navigation
        isAuthenticated={authState.isAuthenticated}
        unreadNotificationCount={notificationUnreadCount}
        unreadMessageCount={messageUnreadCount}
        onOpenAuth={() => setAuthDialogOpen(true)}
        onOpenNotifications={() => console.log('notifications')}
        onOpenMessages={() => console.log('messages')}
        onOpenProfile={() => console.log('profile')}
        onOpenFriends={() => console.log('friends')}
        viewMode={viewMode}
        onViewChange={setViewMode}
        onLogout={logout}
        currentUser={authState.user}
      />

      <main className="container mx-auto px-4 py-8">
        {viewMode === 'home' && (
          <>
            <h1 className="text-5xl font-bold mb-6">ColorTalk</h1>
            <ColorPalette
              colors={detailedColors}
              selectedColor={selectedColor}
              onSelectColor={setSelectedColor}
              onColorHover={() => console.log('hover')}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNotes.map((note) => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;