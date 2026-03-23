import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Camera, MapPin, Music, BookOpen, Heart, Share2, Save, X, Plus } from 'lucide-react';
import type { DetailedColor } from '@/data/colors';

interface ColorWalkRecordProps {
  color: DetailedColor;
  onSave: (record: any) => void;
  onCancel: () => void;
}

export function ColorWalkRecord({ color, onSave, onCancel }: ColorWalkRecordProps) {
  const [photos, setPhotos] = useState<string[]>([]);
  const [route, setRoute] = useState('');
  const [mood, setMood] = useState('');
  const [music, setMusic] = useState('');
  const [book, setBook] = useState('');
  const [note, setNote] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newPhotos = files.map(file => URL.createObjectURL(file));
      setPhotos([...photos, ...newPhotos].slice(0, 9));
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const record = {
      color: color.hex,
      colorName: color.name,
      photos,
      route,
      mood,
      music,
      book,
      note,
      createdAt: new Date().toISOString(),
    };
    onSave(record);
  };

  return (
    <div className="w-full h-screen bg-background overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl"
              style={{ backgroundColor: color.hex }}
            />
            <div>
              <h1 className="font-bold text-lg">{color.name}</h1>
              <p className="text-sm text-muted-foreground">ColorWalk 记录</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={onCancel}>
              <X className="w-5 h-5" />
            </Button>
            <Button onClick={handleSave} className="gap-2">
              <Save className="w-4 h-4" />
              保存
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Photo Grid */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Camera className="w-6 h-6" />
              漫步瞬间
            </h2>
            <Badge variant="outline">
              {photos.length}/9
            </Badge>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {photos.map((photo, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden group">
                <img
                  src={photo}
                  alt={`Photo ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <button
                  onClick={() => handleRemovePhoto(index)}
                  className="absolute top-2 right-2 w-8 h-8 bg-destructive/90 text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}

            {photos.length < 9 && (
              <label className="aspect-square rounded-xl border-2 border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors flex items-center justify-center bg-muted/30 hover:bg-muted/50">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <div className="text-center">
                  <Plus className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">添加照片</p>
                </div>
              </label>
            )}
          </div>
        </section>

        {/* Route */}
        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            漫步路线
          </h2>
          <Input
            placeholder="记录你的漫步路线（例如：从公园到咖啡馆）"
            value={route}
            onChange={(e) => setRoute(e.target.value)}
          />
        </section>

        {/* Mood and Details */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5" />
            漫步感受
          </h2>

          <Tabs defaultValue="mood" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="mood">心情</TabsTrigger>
              <TabsTrigger value="music">音乐</TabsTrigger>
              <TabsTrigger value="book">书籍</TabsTrigger>
            </TabsList>

            <TabsContent value="mood" className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {color.mood.map((m) => (
                  <Badge
                    key={m}
                    variant={mood === m ? 'default' : 'outline'}
                    className="cursor-pointer px-4 py-2 text-base"
                    onClick={() => setMood(m)}
                  >
                    {m}
                  </Badge>
                ))}
              </div>
              <Input
                placeholder="或者输入其他心情..."
                value={mood}
                onChange={(e) => setMood(e.target.value)}
              />
            </TabsContent>

            <TabsContent value="music" className="space-y-4">
              <Input
                placeholder="分享这次漫步听的音乐..."
                value={music}
                onChange={(e) => setMusic(e.target.value)}
                prefix={<Music className="w-4 h-4 text-muted-foreground" />}
              />
              <p className="text-sm text-muted-foreground">
                音乐能让漫步更有感觉，记录下那首触动你的歌吧
              </p>
            </TabsContent>

            <TabsContent value="book" className="space-y-4">
              <Input
                placeholder="分享正在读的书..."
                value={book}
                onChange={(e) => setBook(e.target.value)}
                prefix={<BookOpen className="w-4 h-4 text-muted-foreground" />}
              />
              <p className="text-sm text-muted-foreground">
                书和颜色的碰撞，会产生怎样的灵感呢？
              </p>
            </TabsContent>
          </Tabs>
        </section>

        {/* Note */}
        <section>
          <h2 className="text-xl font-bold mb-4">漫步笔记</h2>
          <Textarea
            placeholder="写下你的漫步故事、发现的美好，或者此刻的心情..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={6}
            className="resize-none"
          />
        </section>

        {/* Share Button */}
        <section className="pb-24">
          <Button
            size="lg"
            variant="outline"
            className="w-full gap-2"
          >
            <Share2 className="w-5 h-5" />
            分享到社交平台
          </Button>
        </section>
      </div>
    </div>
  );
}
