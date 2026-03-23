import { useState, useEffect, useCallback } from 'react';
import type { User, FriendRequest, Friendship } from '@/types';

// Mock data
let mockFriendRequests: FriendRequest[] = [];
let mockFriendships: Friendship[] = [];

export function useFriends(currentUserId?: string) {
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);
  const [friendships, setFriendships] = useState<Friendship[]>([]);
  const [friends, setFriends] = useState<User[]>([]);

  // Load initial data
  useEffect(() => {
    if (currentUserId) {
      // Load friend requests where user is either sender or receiver
      const requests = mockFriendRequests.filter(
        req => req.toUserId === currentUserId || req.fromUserId === currentUserId
      );
      setFriendRequests(requests);

      // Load friendships
      const userFriendships = mockFriendships.filter(
        f => (f.user1Id === currentUserId || f.user2Id === currentUserId) && f.status === 'active'
      );
      setFriendships(userFriendships);
    }
  }, [currentUserId]);

  // Get all friends
  const getFriends = useCallback((users: User[]): User[] => {
    if (!currentUserId) return [];
    return friendships
      .map(f => {
        const friendId = f.user1Id === currentUserId ? f.user2Id : f.user1Id;
        return users.find(u => u.id === friendId);
      })
      .filter((u): u is User => u !== undefined);
  }, [friendships, currentUserId]);

  // Send friend request
  const sendFriendRequest = useCallback(async (toUserId: string) => {
    if (!currentUserId) throw new Error('未登录');

    // Check if already friends
    const existing = mockFriendships.find(
      f => (f.user1Id === currentUserId && f.user2Id === toUserId) ||
           (f.user1Id === toUserId && f.user2Id === currentUserId)
    );
    if (existing) throw new Error('已经是好友');

    // Check if request already exists
    const existingRequest = mockFriendRequests.find(
      r => (r.fromUserId === currentUserId && r.toUserId === toUserId) ||
           (r.fromUserId === toUserId && r.toUserId === currentUserId)
    );
    if (existingRequest) throw new Error('好友请求已存在');

    const newRequest: FriendRequest = {
      id: `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      fromUserId: currentUserId,
      toUserId,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    mockFriendRequests.push(newRequest);
    setFriendRequests([...mockFriendRequests]);

    return newRequest;
  }, [currentUserId]);

  // Accept friend request
  const acceptFriendRequest = useCallback(async (requestId: string, users: User[]) => {
    const requestIndex = mockFriendRequests.findIndex(r => r.id === requestId);
    if (requestIndex === -1) throw new Error('请求不存在');

    const request = mockFriendRequests[requestIndex];
    if (request.toUserId !== currentUserId) throw new Error('无权限');

    // Update request status
    mockFriendRequests[requestIndex] = { ...request, status: 'accepted' };

    // Create friendship
    const newFriendship: Friendship = {
      id: `friend_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      user1Id: request.fromUserId,
      user2Id: request.toUserId,
      status: 'active',
      createdAt: new Date().toISOString(),
    };

    mockFriendships.push(newFriendship);
    setFriendRequests([...mockFriendRequests]);
    setFriendships([...mockFriendships]);
  }, [currentUserId]);

  // Reject friend request
  const rejectFriendRequest = useCallback(async (requestId: string) => {
    mockFriendRequests = mockFriendRequests.filter(r => r.id !== requestId);
    setFriendRequests([...mockFriendRequests]);
  }, []);

  // Remove friend
  const removeFriend = useCallback(async (friendId: string) => {
    if (!currentUserId) throw new Error('未登录');

    const friendshipIndex = mockFriendships.findIndex(
      f => (f.user1Id === currentUserId && f.user2Id === friendId) ||
           (f.user1Id === friendId && f.user2Id === currentUserId)
    );

    if (friendshipIndex === -1) throw new Error('好友关系不存在');

    mockFriendships.splice(friendshipIndex, 1);
    setFriendships([...mockFriendships]);
  }, [currentUserId]);

  // Block user
  const blockUser = useCallback(async (userId: string) => {
    // Remove friendship if exists
    removeFriend(userId);

    // Create blocked friendship
    const blockedFriendship: Friendship = {
      id: `block_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      user1Id: currentUserId!,
      user2Id: userId,
      status: 'blocked',
      createdAt: new Date().toISOString(),
    };

    mockFriendships.push(blockedFriendship);
    setFriendships([...mockFriendships]);
  }, [currentUserId, removeFriend]);

  // Get pending requests
  const getPendingRequests = useCallback((): FriendRequest[] => {
    if (!currentUserId) return [];
    return friendRequests.filter(
      r => r.toUserId === currentUserId && r.status === 'pending'
    );
  }, [friendRequests, currentUserId]);

  // Check if user is friend
  const isFriend = useCallback((userId: string): boolean => {
    if (!currentUserId) return false;
    return friendships.some(
      f => (f.user1Id === currentUserId && f.user2Id === userId) ||
           (f.user1Id === userId && f.user2Id === currentUserId)
    );
  }, [friendships, currentUserId]);

  return {
    friendRequests,
    friendships,
    friends,
    getFriends,
    sendFriendRequest,
    acceptFriendRequest,
    rejectFriendRequest,
    removeFriend,
    blockUser,
    getPendingRequests,
    isFriend,
  };
}
