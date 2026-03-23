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
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/hooks/useAuth';
import { User, Lock, Mail, Phone, XCircle } from 'lucide-react';

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLogin?: (credentials: any) => void;
  onRegister?: (userData: any) => void;
}

export function AuthDialog({ open, onOpenChange, onLogin, onRegister }: AuthDialogProps) {
  const { authState, register, login, sendPhoneCode, sendEmailCode } = useAuth();
  const [error, setError] = useState('');

  // Login form
  const [loginForm, setLoginForm] = useState({
    username: '',
    password: '',
  });

  // Register form
  const [registerForm, setRegisterForm] = useState({
    username: '',
    phone: '',
    phoneCode: '',
    email: '',
    emailCode: '',
    firstName: '',
    lastName: '',
    mbti: '',
    zodiac: '',
  });

  const [phoneCodeSent, setPhoneCodeSent] = useState(false);
  const [phoneCodeTimer, setPhoneCodeTimer] = useState(0);
  const [emailCodeSent, setEmailCodeSent] = useState(false);
  const [emailCodeTimer, setEmailCodeTimer] = useState(0);
  const [loading, setLoading] = useState(false);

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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (onLogin) {
        await onLogin({ username: loginForm.username, password: loginForm.password });
      } else {
        await login({ username: loginForm.username, password: loginForm.password });
      }
      onOpenChange(false);
    } catch (err: any) {
      setError(err.message || '登录失败');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (onRegister) {
        await onRegister(registerForm);
      } else {
        await register(registerForm);
      }
      onOpenChange(false);
    } catch (err: any) {
      setError(err.message || '注册失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSendPhoneCode = async () => {
    if (!/^1[3-9]\d{9}$/.test(registerForm.phone)) {
      setError('手机号格式错误');
      return;
    }

    try {
      await sendPhoneCode(registerForm.phone);
      setPhoneCodeSent(true);
      setPhoneCodeTimer(60);
      const timer = setInterval(() => {
        setPhoneCodeTimer(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setPhoneCodeSent(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: any) {
      setError(err.message || '发送失败');
    }
  };

  const handleSendEmailCode = async () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerForm.email)) {
      setError('邮箱格式错误');
      return;
    }

    try {
      await sendEmailCode(registerForm.email);
      setEmailCodeSent(true);
      setEmailCodeTimer(60);
      const timer = setInterval(() => {
        setEmailCodeTimer(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setEmailCodeSent(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: any) {
      setError(err.message || '发送失败');
    }
  };

  if (authState.isAuthenticated) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>欢迎来到 ColorWalk</DialogTitle>
          <DialogDescription>
            登录或注册，开始你的颜色漫步之旅
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">登录</TabsTrigger>
            <TabsTrigger value="register">注册</TabsTrigger>
          </TabsList>

          {/* Login Tab */}
          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-username">用户名</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="login-username"
                    placeholder="请输入用户名"
                    className="pl-10"
                    value={loginForm.username}
                    onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">密码</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="请输入密码"
                    className="pl-10"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    required
                  />
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <XCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? '登录中...' : '登录'}
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                演示账号：用户名 demo，密码任意
              </p>
            </form>
          </TabsContent>

          {/* Register Tab */}
          <TabsContent value="register">
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-username">用户名 *</Label>
                  <Input
                    id="reg-username"
                    placeholder="请输入用户名"
                    value={registerForm.username}
                    onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-phone">手机号 *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="reg-phone"
                      placeholder="请输入手机号"
                      className="pl-10"
                      value={registerForm.phone}
                      onChange={(e) => setRegisterForm({ ...registerForm, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reg-phone-code">手机验证码 *</Label>
                <div className="flex gap-2">
                  <Input
                    id="reg-phone-code"
                    placeholder="请输入验证码"
                    value={registerForm.phoneCode}
                    onChange={(e) => setRegisterForm({ ...registerForm, phoneCode: e.target.value })}
                    required
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleSendPhoneCode}
                    disabled={phoneCodeSent || !registerForm.phone}
                  >
                    {phoneCodeSent ? `${phoneCodeTimer}秒` : '发送验证码'}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reg-email">邮箱（选填）</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="reg-email"
                    type="email"
                    placeholder="请输入邮箱"
                    className="pl-10"
                    value={registerForm.email}
                    onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                  />
                </div>
              </div>

              {registerForm.email && (
                <div className="space-y-2">
                  <Label htmlFor="reg-email-code">邮箱验证码（选填）</Label>
                  <div className="flex gap-2">
                    <Input
                      id="reg-email-code"
                      placeholder="请输入验证码"
                      value={registerForm.emailCode}
                      onChange={(e) => setRegisterForm({ ...registerForm, emailCode: e.target.value })}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleSendEmailCode}
                      disabled={emailCodeSent}
                    >
                      {emailCodeSent ? `${emailCodeTimer}秒` : '发送验证码'}
                    </Button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-firstname">姓（选填）</Label>
                  <Input
                    id="reg-firstname"
                    placeholder="王"
                    value={registerForm.firstName}
                    onChange={(e) => setRegisterForm({ ...registerForm, firstName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-lastname">名（选填）</Label>
                  <Input
                    id="reg-lastname"
                    placeholder="小明"
                    value={registerForm.lastName}
                    onChange={(e) => setRegisterForm({ ...registerForm, lastName: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-mbti">MBTI（选填）</Label>
                  <select
                    id="reg-mbti"
                    className="w-full px-3 py-2 rounded-lg border bg-background text-sm"
                    value={registerForm.mbti}
                    onChange={(e) => setRegisterForm({ ...registerForm, mbti: e.target.value })}
                  >
                    <option value="">选择 MBTI 类型</option>
                    {mbtiTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-zodiac">星座（选填）</Label>
                  <select
                    id="reg-zodiac"
                    className="w-full px-3 py-2 rounded-lg border bg-background text-sm"
                    value={registerForm.zodiac}
                    onChange={(e) => setRegisterForm({ ...registerForm, zodiac: e.target.value })}
                  >
                    <option value="">选择星座</option>
                    {zodiacs.map(sign => (
                      <option key={sign} value={sign}>{sign}</option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <XCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? '注册中...' : '注册'}
              </Button>

              <p className="text-xs text-muted-foreground">
                * 为必填项，其他为选填项
              </p>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
