import { useState } from 'react';
import { Navigation } from './components/Navigation';
import type { Note, User } from './types';
import { useAuth } from './hooks/useAuth';

function App() {
  const { authState } = useAuth();
  const [viewMode, setViewMode] = useState<'home' | 'feed'>('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Navigation
        isAuthenticated={authState.isAuthenticated}
        unreadNotificationCount={0}
        unreadMessageCount={0}
        onOpenAuth={() => console.log('open auth')}
        onOpenNotifications={() => console.log('open notifications')}
        onOpenMessages={() => console.log('open messages')}
        onOpenProfile={() => console.log('open profile')}
        onOpenFriends={() => console.log('open friends')}
        viewMode={viewMode}
        onViewChange={setViewMode}
        onLogout={() => console.log('logout')}
        currentUser={authState.user}
      />
      
      <main className="container mx-auto px-4 py-8">
        {viewMode === 'home' && (
          <div>
            <h1>首页</h1>
          </div>
        )}
        
        {viewMode === 'feed' && (
          <div>
            <h1>ColorWalk</h1>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;