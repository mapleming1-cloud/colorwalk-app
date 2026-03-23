import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Palette, Search, Bell, MessageSquare, LogIn, User, Users, LogOut, Home, MessageCircle, Camera, Music } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { User as UserType } from '@/types';

interface NavigationProps {
  isAuthenticated: boolean;
  unreadNotificationCount: number;
  unreadMessageCount: number;
  onOpenAuth: () => void;
  onOpenNotifications: () => void;
  onOpenMessages: () => void;
  onOpenProfile: () => void;
  onOpenFriends: () => void;
  viewMode: 'colortalk' | 'colorwalk' | 'record' | 'collection';
  subView?: 'feed' | 'music' | 'palette' | 'collection';
  onViewChange: (mode: 'colortalk' | 'colorwalk' | 'record' | 'collection') => void;
  onSubViewChange?: (view: 'feed' | 'music' | 'collection') => void;
  onLogout: () => void;
  currentUser: UserType | null;
}

export function Navigation({
  isAuthenticated,
  unreadNotificationCount,
  unreadMessageCount,
  onOpenAuth,
  onOpenNotifications,
  onOpenMessages,
  onOpenProfile,
  onOpenFriends,
  viewMode,
  subView,
  onViewChange,
  onSubViewChange,
  onLogout,
  currentUser,
}: NavigationProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo - 点击切换 */}
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onViewChange(viewMode === 'colortalk' ? 'colorwalk' : 'colortalk')}
        >
          <div
            className={`
              w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300
              ${viewMode === 'colortalk'
                ? 'bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500'
                : 'bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500'}
              group-hover:scale-110
            `}
          >
            <Palette className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl transition-colors duration-300">
              {viewMode === 'colortalk' ? 'ColorTalk' : 'ColorWalk'}
            </h1>
            <p className="text-xs text-muted-foreground">
              {viewMode === 'colortalk' ? '颜色论坛' : '色彩漫步'}
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索颜色、音乐、书籍..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {/* Center Navigation - 根据当前模式显示不同导航 */}
        <div className="hidden md:flex items-center gap-1">
          {viewMode === 'colortalk' ? (
            <>
              <Button
                variant={subView === 'feed' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onSubViewChange?.('feed')}
              >
                <Home className="w-4 h-4 mr-2" />
                推荐
              </Button>
              <Button
                variant={subView === 'music' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onSubViewChange?.('music')}
              >
                <Music className="w-4 h-4 mr-2" />
                音乐
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant={subView === 'palette' || subView === 'collection' ? 'default' : 'ghost'}
                    size="sm"
                  >
                    <Palette className="w-4 h-4 mr-2" />
                    颜色
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => onSubViewChange?.('palette')}>
                    <Palette className="w-4 h-4 mr-2" />
                    选择颜色
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onSubViewChange?.('collection')}>
                    <Image className="w-4 h-4 mr-2" />
                    色卡
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button
                variant={viewMode === 'colorwalk' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewChange('colorwalk')}
              >
                <Camera className="w-4 h-4 mr-2" />
                漫步
              </Button>
              <Button
                variant={viewMode === 'collection' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onViewChange('collection')}
              >
                <Palette className="w-4 h-4 mr-2" />
                色卡
              </Button>
            </>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              {/* Friends */}
              <Button
                variant="ghost"
                size="icon"
                onClick={onOpenFriends}
              >
                <Users className="w-5 h-5" />
              </Button>

              {/* Notifications */}
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={onOpenNotifications}
              >
                <Bell className="w-5 h-5" />
                {unreadNotificationCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute top-0 right-0 h-5 w-5 p-0 flex items-center justify-center text-xs"
                  >
                    {unreadNotificationCount}
                  </Badge>
                )}
              </Button>

              {/* Messages */}
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={onOpenMessages}
              >
                <MessageSquare className="w-5 h-5" />
                {unreadMessageCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute top-0 right-0 h-5 w-5 p-0 flex items-center justify-center text-xs"
                  >
                    {unreadMessageCount}
                  </Badge>
                )}
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    {currentUser ? (
                      <Avatar className="h-8 w-8">
                        <AvatarFallback
                          style={{
                            backgroundColor: currentUser.id === '1' ? '#8b5cf6' : '#3b82f6',
                          }}
                        >
                          {currentUser.username[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    ) : (
                      <User className="w-5 h-5" />
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    {currentUser?.username}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onOpenProfile}>
                    <User className="w-4 h-4 mr-2" />
                    个人资料
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={onOpenFriends}>
                    <Users className="w-4 h-4 mr-2" />
                    好友管理
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout} className="text-destructive">
                    <LogOut className="w-4 h-4 mr-2" />
                    登出
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Button variant="default" onClick={onOpenAuth}>
              <LogIn className="w-4 h-4 mr-2" />
              登录
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t px-4 py-2 flex items-center justify-around">
        {viewMode === 'colortalk' ? (
          <>
            <Button
              variant={subView === 'feed' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => onSubViewChange?.('feed')}
            >
              <Home className="w-5 h-5" />
            </Button>
            <Button
              variant={subView === 'music' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => onSubViewChange?.('music')}
            >
              <Music className="w-5 h-5" />
            </Button>
            <Button
              variant={subView === 'collection' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => onSubViewChange?.('collection')}
            >
              <Palette className="w-5 h-5" />
            </Button>
          </>
        ) : (
          <>
            <Button
              variant={viewMode === 'colorwalk' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => onViewChange('colorwalk')}
            >
              <Camera className="w-5 h-5" />
            </Button>
            <Button
              variant={viewMode === 'collection' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => onViewChange('collection')}
            >
              <Palette className="w-5 h-5" />
            </Button>
          </>
        )}
        <Button variant="ghost" size="icon" onClick={onOpenFriends}>
          <Users className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onOpenMessages}>
          <MessageSquare className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onOpenNotifications}>
          <Bell className="w-5 h-5" />
        </Button>
      </div>
    </nav>
  );
}
