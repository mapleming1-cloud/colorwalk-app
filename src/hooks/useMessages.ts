import { useState, useEffect } from 'react';
import type { Message, User } from '@/types';

// Mock messages database
let mockMessages: Message[] = [];

export function useMessages(currentUserId: string | undefined) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (currentUserId) {
      loadMessages();
    }
  }, [currentUserId]);

  const loadMessages = () => {
    const userMessages = mockMessages.filter(
      m => m.toUserId === currentUserId || m.fromUserId === currentUserId
    );
    setMessages(userMessages);
    updateUnreadCount(userMessages);
  };

  const updateUnreadCount = (msgs: Message[]) => {
    const unread = msgs.filter(m => m.toUserId === currentUserId && !m.read).length;
    setUnreadCount(unread);
  };

  const sendMessage = async (toUserId: string, content: string) => {
    if (!currentUserId) {
      throw new Error('请先登录');
    }

    const newMessage: Message = {
      id: String(mockMessages.length + 1),
      fromUserId: currentUserId,
      toUserId,
      content,
      createdAt: new Date().toISOString(),
      read: false,
    };

    mockMessages.push(newMessage);
    loadMessages();

    // In real app, send push notification to recipient
    return newMessage;
  };

  const markAsRead = (messageId: string) => {
    const index = mockMessages.findIndex(m => m.id === messageId);
    if (index >= 0) {
      mockMessages[index].read = true;
      loadMessages();
    }
  };

  const markAllAsRead = () => {
    mockMessages = mockMessages.map(m =>
      m.toUserId === currentUserId ? { ...m, read: true } : m
    );
    loadMessages();
  };

  const deleteMessage = (messageId: string) => {
    mockMessages = mockMessages.filter(m => m.id !== messageId);
    loadMessages();
  };

  const getConversation = (otherUserId: string) => {
    return messages.filter(
      m =>
        (m.fromUserId === currentUserId && m.toUserId === otherUserId) ||
        (m.fromUserId === otherUserId && m.toUserId === currentUserId)
    ).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  };

  const getAllConversations = (allUsers: User[]) => {
    const uniqueUserIds = new Set<string>();

    messages.forEach(m => {
      if (m.fromUserId === currentUserId) {
        uniqueUserIds.add(m.toUserId);
      } else if (m.toUserId === currentUserId) {
        uniqueUserIds.add(m.fromUserId);
      }
    });

    return Array.from(uniqueUserIds)
      .map(userId => ({
        user: allUsers.find(u => u.id === userId),
        lastMessage: messages
          .filter(
            m =>
              (m.fromUserId === currentUserId && m.toUserId === userId) ||
              (m.fromUserId === userId && m.toUserId === currentUserId)
          )
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0],
      }))
      .filter(conv => conv.user !== undefined);
  };

  return {
    messages,
    unreadCount,
    sendMessage,
    markAsRead,
    markAllAsRead,
    deleteMessage,
    getConversation,
    getAllConversations,
    loadMessages,
  };
}
