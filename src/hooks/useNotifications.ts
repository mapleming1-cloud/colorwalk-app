import { useState, useEffect } from 'react';
import type { Notification } from '@/types';

// Mock notifications database
let mockNotifications: Notification[] = [];

export function useNotifications(userId: string | undefined) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (userId) {
      loadNotifications();
    }
  }, [userId]);

  const loadNotifications = () => {
    const userNotifications = mockNotifications
      .filter(n => n.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setNotifications(userNotifications);
    updateUnreadCount(userNotifications);
  };

  const updateUnreadCount = (notifs: Notification[]) => {
    const unread = notifs.filter(n => !n.read).length;
    setUnreadCount(unread);
  };

  const createNotification = async (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => {
    const newNotification: Notification = {
      id: String(mockNotifications.length + 1),
      ...notification,
      createdAt: new Date().toISOString(),
      read: false,
    };

    mockNotifications.push(newNotification);

    if (notification.userId === userId) {
      loadNotifications();
    }

    return newNotification;
  };

  const markAsRead = (notificationId: string) => {
    const index = mockNotifications.findIndex(n => n.id === notificationId);
    if (index >= 0) {
      mockNotifications[index].read = true;
      loadNotifications();
    }
  };

  const markAllAsRead = () => {
    mockNotifications = mockNotifications.map(n =>
      n.userId === userId ? { ...n, read: true } : n
    );
    loadNotifications();
  };

  const deleteNotification = (notificationId: string) => {
    mockNotifications = mockNotifications.filter(n => n.id !== notificationId);
    loadNotifications();
  };

  const clearAll = () => {
    mockNotifications = mockNotifications.filter(n => n.userId !== userId);
    loadNotifications();
  };

  return {
    notifications,
    unreadCount,
    createNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
    loadNotifications,
  };
}
