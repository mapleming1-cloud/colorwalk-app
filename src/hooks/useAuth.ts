import { useState, useEffect } from 'react';
import type { User, AuthState } from '@/types';

// Mock user database
let mockUsers: User[] = [
  {
    id: '1',
    username: 'maple',
    phone: '13800138000',
    phoneVerified: true,
    email: 'maple@example.com',
    emailVerified: true,
    password: 'Wangjiayan123',
    mbti: 'ENFP',
    zodiac: '双子座',
    bio: '热爱生活,喜欢探索世界的每一个角落',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    username: 'JP',
    phone: '13800138001',
    phoneVerified: true,
    email: 'jp@example.com',
    emailVerified: true,
    password: '12345',
    mbti: 'INTJ',
    zodiac: '天蝎座',
    bio: '思考者,喜欢深度交流',
    createdAt: new Date().toISOString(),
  },
];

let currentUser: User | null = null;
let authToken: string | null = null;

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
  });

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('currentUser');
    const savedToken = localStorage.getItem('authToken');
    if (savedUser && savedToken) {
      const user = JSON.parse(savedUser);
      currentUser = user;
      authToken = savedToken;
      setAuthState({
        isAuthenticated: true,
        user,
        token: savedToken,
      });
    }
  }, []);

  const register = async (userData: {
    username: string;
    phone: string;
    phoneCode: string;
    email?: string;
    emailCode?: string;
    firstName?: string;
    lastName?: string;
    mbti?: string;
    zodiac?: string;
  }) => {
    // Validate phone code (mock: accept any 6-digit code)
    if (userData.phoneCode.length !== 6) {
      throw new Error('手机验证码格式错误');
    }

    // Validate email code if provided
    if (userData.email && userData.emailCode && userData.emailCode.length !== 6) {
      throw new Error('邮箱验证码格式错误');
    }

    // Check if username exists
    if (mockUsers.find(u => u.username === userData.username)) {
      throw new Error('用户名已存在');
    }

    // Check if phone exists
    if (mockUsers.find(u => u.phone === userData.phone)) {
      throw new Error('手机号已被注册');
    }

    // Create new user
    const newUser: User = {
      id: String(mockUsers.length + 1),
      username: userData.username,
      phone: userData.phone,
      phoneVerified: true,
      email: userData.email,
      emailVerified: userData.email ? true : false,
      firstName: userData.firstName,
      lastName: userData.lastName,
      mbti: userData.mbti,
      zodiac: userData.zodiac,
      createdAt: new Date().toISOString(),
    };

    mockUsers.push(newUser);
    const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Save to localStorage
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    localStorage.setItem('authToken', token);

    currentUser = newUser;
    authToken = token;

    setAuthState({
      isAuthenticated: true,
      user: newUser,
      token,
    });

    return { user: newUser, token };
  };

  const login = async (credentials: {
    username: string;
    password?: string;
    phone?: string;
  }) => {
    const user = mockUsers.find(u => u.username === credentials.username);

    if (!user) {
      throw new Error('用户不存在');
    }

    // In real app, verify password
    const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('authToken', token);

    currentUser = user;
    authToken = token;

    setAuthState({
      isAuthenticated: true,
      user,
      token,
    });

    return { user, token };
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
    currentUser = null;
    authToken = null;
    setAuthState({
      isAuthenticated: false,
      user: null,
    });
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!currentUser) {
      throw new Error('未登录');
    }

    const currentUserValue = currentUser;
    const updatedUser = { ...currentUserValue, ...updates };
    const userIndex = mockUsers.findIndex(u => u.id === currentUserValue.id);

    if (userIndex >= 0) {
      mockUsers[userIndex] = updatedUser;
    }

    currentUser = updatedUser;
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    setAuthState({
      isAuthenticated: true,
      user: updatedUser,
      token: authToken || undefined,
    });

    return updatedUser;
  };

  const sendPhoneCode = async (phone: string) => {
    // Mock: simulate sending SMS
    console.log(`发送验证码到 ${phone}: 123456`);
    return { success: true, message: '验证码已发送' };
  };

  const sendEmailCode = async (email: string) => {
    // Mock: simulate sending email
    console.log(`发送验证码到 ${email}: 123456`);
    return { success: true, message: '验证码已发送' };
  };

  return {
    authState,
    register,
    login,
    logout,
    updateProfile,
    sendPhoneCode,
    sendEmailCode,
  };
}
