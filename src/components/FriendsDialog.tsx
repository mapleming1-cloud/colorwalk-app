import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useFriends } from '@/hooks/useFriends';
import type { User } from '@/types';
import {
  UserPlus,
  Check,
  X,
  Search,
  MessageSquare,
  User as UserIcon,
} from 'lucide-react';

interface FriendsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentUserId: string | undefined;
  allUsers: User[];
  onOpenMessages?: (userId: string) => void;
}

export function FriendsDialog({
  open,
  onOpenChange,
  currentUserId,
  allUsers,
  onOpenMessages,
}: FriendsDialogProps) {
  const {
    friends,
    getFriends,
    sendFriendRequest,
    acceptFriendRequest,
    rejectFriendRequest,
    removeFriend,
    getPendingRequests,
    isFriend,
  } = useFriends(currentUserId);

  const [searchQuery, setSearchQuery] = useState('');
  const [localFriends, setLocalFriends] = useState<User[]>([]);
  const [pendingRequests, setPendingRequests] = useState<any[]>([]);

  // Load friends
  useEffect(() => {
    if (open && currentUserId) {
      setLocalFriends(getFriends(allUsers));
      setPendingRequests(getPendingRequests());
    }
  }, [open, currentUserId, allUsers, getFriends, getPendingRequests]);

  // Refresh friends list
  const refreshFriends = () => {
    setLocalFriends(getFriends(allUsers));
    setPendingRequests(getPendingRequests());
  };

  const filteredUsers = allUsers.filter(user => {
    if (user.id === currentUserId) return false;
    if (searchQuery) {
      return user.username.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const handleSendRequest = async (userId: string) => {
    try {
      await sendFriendRequest(userId);
      alert('好友请求已发送');
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleAcceptRequest = async (requestId: string) => {
    try {
      await acceptFriendRequest(requestId, allUsers);
      refreshFriends();
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleRejectRequest = async (requestId: string) => {
    try {
      await rejectFriendRequest(requestId);
      refreshFriends();
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleRemoveFriend = async (friendId: string) => {
    if (confirm('确定要删除这个好友吗？')) {
      try {
        await removeFriend(friendId);
        refreshFriends();
      } catch (error: any) {
        alert(error.message);
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle className="flex items-center gap-2">
            <UserIcon className="w-5 h-5" />
            好友管理
          </DialogTitle>
          <DialogDescription>
            添加好友、管理好友列表、处理好友请求
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="friends" className="flex-1 flex flex-col">
          <TabsList className="grid w-full grid-cols-3 m-4">
            <TabsTrigger value="friends">
              好友 ({localFriends.length})
            </TabsTrigger>
            <TabsTrigger value="requests">
              请求 ({pendingRequests.length})
            </TabsTrigger>
            <TabsTrigger value="find">
              发现好友
            </TabsTrigger>
          </TabsList>

          {/* Friends Tab */}
          <TabsContent value="friends" className="flex-1 overflow-hidden">
            <ScrollArea className="h-[500px]">
              {localFriends.length === 0 ? (
                <div className="p-8 text-center">
                  <UserIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">还没有好友</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    去发现页面添加一些好友吧！
                  </p>
                </div>
              ) : (
                <div className="divide-y">
                  {localFriends.map((friend) => (
                    <div
                      key={friend.id}
                      className="p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback style={{ backgroundColor: friend.id === '1' ? '#8b5cf6' : '#3b82f6' }}>
                              {friend.username[0].toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{friend.username}</p>
                            {friend.mbti && (
                              <p className="text-xs text-muted-foreground">
                                {friend.mbti}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {onOpenMessages && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                onOpenMessages(friend.id);
                                onOpenChange(false);
                              }}
                            >
                              <MessageSquare className="w-4 h-4" />
                            </Button>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRemoveFriend(friend.id)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          {/* Requests Tab */}
          <TabsContent value="requests" className="flex-1 overflow-hidden">
            <ScrollArea className="h-[500px]">
              {pendingRequests.length === 0 ? (
                <div className="p-8 text-center">
                  <UserPlus className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">没有待处理的好友请求</p>
                </div>
              ) : (
                <div className="divide-y">
                  {pendingRequests.map((request) => {
                    const requester = allUsers.find(u => u.id === request.fromUserId);
                    if (!requester) return null;

                    return (
                      <div
                        key={request.id}
                        className="p-4 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback style={{ backgroundColor: '#8b5cf6' }}>
                                {requester.username[0].toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">{requester.username}</p>
                              <p className="text-xs text-muted-foreground">
                                想要添加你为好友
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="default"
                              size="sm"
                              onClick={() => handleAcceptRequest(request.id)}
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRejectRequest(request.id)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          {/* Find Friends Tab */}
          <TabsContent value="find" className="flex-1 overflow-hidden">
            <div className="p-4 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="搜索用户..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <ScrollArea className="h-[400px]">
                {filteredUsers.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    没有找到用户
                  </div>
                ) : (
                  <div className="divide-y">
                    {filteredUsers.map((user) => {
                      const isFriendUser = isFriend(user.id);
                      const isCurrentUser = user.id === currentUserId;

                      return (
                        <div
                          key={user.id}
                          className="p-4 hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarFallback style={{ backgroundColor: user.id === '1' ? '#8b5cf6' : '#3b82f6' }}>
                                  {user.username[0].toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold">{user.username}</p>
                                {user.mbti && (
                                  <p className="text-xs text-muted-foreground">
                                    {user.mbti}
                                  </p>
                                )}
                              </div>
                            </div>
                            {isCurrentUser ? (
                              <Badge variant="secondary">自己</Badge>
                            ) : isFriendUser ? (
                              <Badge variant="secondary">已是好友</Badge>
                            ) : (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleSendRequest(user.id)}
                              >
                                <UserPlus className="w-4 h-4 mr-1" />
                                添加
                              </Button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </ScrollArea>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
