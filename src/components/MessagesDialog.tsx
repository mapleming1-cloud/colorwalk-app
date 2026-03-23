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
import { useMessages } from '@/hooks/useMessages';
import type { User } from '@/types';
import { Send, MessageSquare, Check, X } from 'lucide-react';

interface MessagesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentUserId: string | undefined;
  allUsers: User[];
}

interface Conversation {
  user: User;
  lastMessage: any;
}

export function MessagesDialog({ open, onOpenChange, currentUserId, allUsers }: MessagesDialogProps) {
  const { sendMessage, getConversation, getAllConversations, markAsRead } = useMessages(currentUserId);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentMessages, setCurrentMessages] = useState<any[]>([]);

  useEffect(() => {
    if (open && currentUserId) {
      const convos = getAllConversations(allUsers);
      setConversations(convos.filter(c => c.user !== undefined) as any);
    }
  }, [open, currentUserId, allUsers]);

  useEffect(() => {
    if (selectedUser) {
      const msgs = getConversation(selectedUser.id);
      setCurrentMessages(msgs);
      // Mark messages as read
      msgs.forEach(msg => {
        if (!msg.read && msg.toUserId === currentUserId) {
          markAsRead(msg.id);
        }
      });
    }
  }, [selectedUser]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) return;

    try {
      await sendMessage(selectedUser.id, newMessage);
      setNewMessage('');

      // Refresh messages
      const msgs = getConversation(selectedUser.id);
      setCurrentMessages(msgs);

      // Refresh conversations
      const convos = getAllConversations(allUsers);
      setConversations(convos.filter(c => c.user !== undefined) as any);
    } catch (error) {
      console.error('发送消息失败', error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] p-0">
        <div className="flex h-[80vh]">
          {/* Conversations List */}
          <div className="w-80 border-r flex flex-col">
            <DialogHeader className="p-4 border-b">
              <DialogTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                消息
              </DialogTitle>
              <DialogDescription>与好友聊天</DialogDescription>
            </DialogHeader>

            <ScrollArea className="flex-1">
              {conversations.length === 0 ? (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  还没有消息
                </div>
              ) : (
                <div className="divide-y">
                  {conversations.map((conv) => (
                    <button
                      key={conv.user.id}
                      onClick={() => setSelectedUser(conv.user)}
                      className={`w-full p-4 flex items-start gap-3 hover:bg-muted/50 transition-colors ${
                        selectedUser?.id === conv.user.id ? 'bg-muted' : ''
                      }`}
                    >
                      <Avatar>
                        <AvatarFallback style={{ backgroundColor: conv.user.id === '1' ? '#8b5cf6' : '#3b82f6' }}>
                          {conv.user.username[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-sm">{conv.user.username}</p>
                          <span className="text-xs text-muted-foreground">
                            {new Date(conv.lastMessage.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {conv.lastMessage.fromUserId === currentUserId ? '我: ' : ''}
                          {conv.lastMessage.content}
                        </p>
                      </div>
                      {!conv.lastMessage.read && conv.lastMessage.toUserId === currentUserId && (
                        <Badge variant="destructive" className="h-2 w-2 p-0 rounded-full" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {selectedUser ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback style={{ backgroundColor: selectedUser.id === '1' ? '#8b5cf6' : '#3b82f6' }}>
                        {selectedUser.username[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{selectedUser.username}</p>
                      {selectedUser.mbti && (
                        <p className="text-xs text-muted-foreground">{selectedUser.mbti}</p>
                      )}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedUser(null)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  {currentMessages.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
                      开始聊天吧
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {currentMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${msg.fromUserId === currentUserId ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[70%] rounded-lg p-3 ${
                              msg.fromUserId === currentUserId
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted'
                            }`}
                          >
                            <p className="text-sm">{msg.content}</p>
                            <div className="flex items-center justify-end gap-2 mt-1">
                              <span className="text-xs opacity-70">
                                {new Date(msg.createdAt).toLocaleTimeString('zh-CN', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                              {msg.read && msg.fromUserId === currentUserId && (
                                <Check className="w-3 h-3" />
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>

                {/* Input */}
                <div className="p-4 border-t">
                  <div className="flex gap-2">
                    <Input
                      placeholder="输入消息..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>选择一个对话开始聊天</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
