import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { User } from '@/types';
import {
  User as UserIcon,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Edit2,
  Save,
  Heart,
  BookOpen,
  Music,
} from 'lucide-react';

interface UserProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentUser: User | null;
  onUpdate?: (updates: Partial<User>) => void;
}

export function UserProfileDialog({
  open,
  onOpenChange,
  currentUser,
  onUpdate,
}: UserProfileDialogProps) {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    firstName: currentUser?.firstName || '',
    lastName: currentUser?.lastName || '',
    bio: currentUser?.bio || '',
    mbti: currentUser?.mbti || '',
    zodiac: currentUser?.zodiac || '',
  });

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

  const handleSave = () => {
    onUpdate?.(formData);
    setEditMode(false);
  };

  if (!currentUser) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <UserIcon className="w-5 h-5" />
              个人资料
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? (
                <span className="flex items-center gap-1">
                  取消
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <Edit2 className="w-4 h-4" />
                  编辑
                </span>
              )}
            </Button>
          </DialogTitle>
          <DialogDescription>
            管理你的个人信息和偏好设置
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="profile">基本信息</TabsTrigger>
            <TabsTrigger value="preferences">偏好设置</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            {/* Avatar Section */}
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24 border-4 border-primary/20">
                <AvatarFallback
                  style={{
                    backgroundColor: currentUser.id === '1' ? '#8b5cf6' : '#3b82f6',
                  }}
                  className="text-3xl"
                >
                  {currentUser.username[0].toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-1">{currentUser.username}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {currentUser.mbti && (
                    <Badge variant="secondary">{currentUser.mbti}</Badge>
                  )}
                  {currentUser.zodiac && (
                    <Badge variant="outline">{currentUser.zodiac}</Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  加入于 {new Date(currentUser.createdAt).toLocaleDateString('zh-CN')}
                </p>
              </div>
            </div>

            {editMode ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">名</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">姓</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">个人简介</Label>
                  <Textarea
                    id="bio"
                    placeholder="介绍一下你自己..."
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="mbti">MBTI</Label>
                    <select
                      id="mbti"
                      value={formData.mbti}
                      onChange={(e) => setFormData({ ...formData, mbti: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border bg-background"
                    >
                      <option value="">选择 MBTI</option>
                      {mbtiTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zodiac">星座</Label>
                    <select
                      id="zodiac"
                      value={formData.zodiac}
                      onChange={(e) => setFormData({ ...formData, zodiac: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border bg-background"
                    >
                      <option value="">选择星座</option>
                      {zodiacs.map((z) => (
                        <option key={z} value={z}>{z}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setEditMode(false)}>
                    取消
                  </Button>
                  <Button onClick={handleSave}>
                    <Save className="w-4 h-4 mr-2" />
                    保存
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {currentUser.bio && (
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <UserIcon className="w-4 h-4" />
                      个人简介
                    </h4>
                    <p className="text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                      {currentUser.bio}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      邮箱
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {currentUser.email || '未设置'}
                    </p>
                    {currentUser.emailVerified && (
                      <Badge variant="outline" className="mt-1">已验证</Badge>
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      手机号
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {currentUser.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')}
                    </p>
                    {currentUser.phoneVerified && (
                      <Badge variant="outline" className="mt-1">已验证</Badge>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    账户信息
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    加入时间: {new Date(currentUser.createdAt).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6">
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-red-500" />
                  兴趣偏好
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  选择你喜欢的颜色和音乐类型
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>喜欢的颜色</Label>
                    <Input placeholder="例如: 蓝色、紫色" />
                  </div>
                  <div>
                    <Label>音乐类型</Label>
                    <Input placeholder="例如: 流行、摇滚" />
                  </div>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  阅读偏好
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  告诉我们你喜欢的书籍类型
                </p>
                <Input placeholder="例如: 小说、科幻、历史" />
              </div>

              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Music className="w-4 h-4 text-purple-500" />
                  音乐偏好
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  分享你喜欢的音乐和艺术家
                </p>
                <Textarea placeholder="例如: 我喜欢周杰伦、五月天..." rows={3} />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
