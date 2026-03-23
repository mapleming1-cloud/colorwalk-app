import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import type { User as UserType } from '@/types';
import { User, Save, LogOut, Mail, Phone } from 'lucide-react';

interface UserProfileProps {
  currentUser: UserType | null;
  onUpdate?: () => void;
}

export function UserProfile({ currentUser, onUpdate }: UserProfileProps) {
  const { authState, logout, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    username: '',
    mbti: '',
    zodiac: '',
    bio: '',
  });

  useEffect(() => {
    if (currentUser) {
      setProfile({
        firstName: currentUser.firstName || '',
        lastName: currentUser.lastName || '',
        username: currentUser.username,
        mbti: currentUser.mbti || '',
        zodiac: currentUser.zodiac || '',
        bio: currentUser.bio || '',
      });
    }
  }, [currentUser]);

  const mbtiTypes = [
    'INTJ', 'INTP', 'ENTJ', 'ENTP',
    'INFJ', 'INFP', 'ENFJ', 'ENFP',
    'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
    'ISTP', 'ISFP', 'ESTP', 'ESFP'
  ];

  const zodiacs = [
    '白羊座', '金牛座', '双子座', '巨蟹座',
    '狮子座', '处女座', '天秤座', '天蝎座',
    '射手座', '摩羯座', '水瓶座', '双鱼座'
  ];

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProfile(profile);
      setIsEditing(false);
      onUpdate?.();
    } catch (error) {
      console.error('更新失败', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  if (!authState.isAuthenticated || !currentUser) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>欢迎</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            登录后可以发布笔记、与其他用户交流
          </p>
          <div className="text-sm space-y-2">
            <p className="font-medium">登录后你可以：</p>
            <ul className="list-disc list-inside space-y-1 ml-2 text-muted-foreground">
              <li>发布和编辑笔记</li>
              <li>关注其他用户</li>
              <li>发送和接收消息</li>
              <li>接收通知</li>
              <li>管理个人资料</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            个人资料
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-1" />
            退出
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* User Info Display */}
        <div className="flex items-center gap-4 pb-4 border-b">
          <Avatar className="w-16 h-16">
            <AvatarFallback className="text-lg" style={{ backgroundColor: '#8b5cf6' }}>
              {currentUser.username[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{currentUser.username}</h3>
            <div className="flex gap-2 mt-1">
              {currentUser.mbti && (
                <Badge variant="secondary">{currentUser.mbti}</Badge>
              )}
              {currentUser.zodiac && (
                <Badge variant="secondary">{currentUser.zodiac}</Badge>
              )}
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-2 pb-4 border-b">
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">手机：</span>
            <span>{currentUser.phone}</span>
            {currentUser.phoneVerified && (
              <Badge variant="outline" className="text-xs">已验证</Badge>
            )}
          </div>
          {currentUser.email && (
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">邮箱：</span>
              <span>{currentUser.email}</span>
              {currentUser.emailVerified && (
                <Badge variant="outline" className="text-xs">已验证</Badge>
              )}
            </div>
          )}
        </div>

        {/* Edit Form */}
        {isEditing ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">姓</Label>
                <Input
                  id="firstName"
                  placeholder="王"
                  value={profile.firstName}
                  onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">名</Label>
                <Input
                  id="lastName"
                  placeholder="小明"
                  value={profile.lastName}
                  onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">个人简介</Label>
              <Textarea
                id="bio"
                placeholder="介绍一下自己..."
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="mbti">MBTI 类型</Label>
                <select
                  id="mbti"
                  className="w-full px-3 py-2 rounded-lg border bg-background text-sm"
                  value={profile.mbti}
                  onChange={(e) => setProfile({ ...profile, mbti: e.target.value })}
                >
                  <option value="">选择 MBTI 类型</option>
                  {mbtiTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="zodiac">星座</Label>
                <select
                  id="zodiac"
                  className="w-full px-3 py-2 rounded-lg border bg-background text-sm"
                  value={profile.zodiac}
                  onChange={(e) => setProfile({ ...profile, zodiac: e.target.value })}
                >
                  <option value="">选择星座</option>
                  {zodiacs.map(sign => (
                    <option key={sign} value={sign}>{sign}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave} disabled={loading} className="flex-1">
                <Save className="w-4 h-4 mr-1" />
                {loading ? '保存中...' : '保存'}
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                取消
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {currentUser.firstName || currentUser.lastName ? (
              <div className="text-sm">
                <span className="text-muted-foreground">姓名：</span>
                {`${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim()}
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">未设置姓名</div>
            )}

            {currentUser.bio ? (
              <div className="text-sm">
                <span className="text-muted-foreground">简介：</span>
                <p className="mt-1">{currentUser.bio}</p>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">未设置个人简介</div>
            )}

            <Button onClick={() => setIsEditing(true)} variant="outline" className="w-full">
              编辑资料
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
