import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import type { DetailedColor } from '@/data/colors';
import { Plus, X, Image as ImageIcon, Music, BookOpen, Palette } from 'lucide-react';

interface CreateNoteDialogProps {
  colors: DetailedColor[];
  onCreateNote: (note: any) => void;
}

export function CreateNoteDialog({ colors, onCreateNote }: CreateNoteDialogProps) {
  const [open, setOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    music: '',
    book: '',
  });
  const [showAllColors, setShowAllColors] = useState(false);

  const displayedColors = showAllColors ? colors : colors.slice(0, 12);

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  const handleSubmit = () => {
    const note = {
      color: selectedColor.color,
      colorName: selectedColor.name,
      ...formData,
      tags,
      images: [], // In real app, upload images
      createdAt: new Date().toISOString(),
      likes: 0,
    };
    onCreateNote(note);
    setOpen(false);
    setFormData({ title: '', description: '', music: '', book: '' });
    setTags([]);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          发布笔记
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>创建新笔记</DialogTitle>
          <DialogDescription>
            分享你喜欢的颜色、音乐、书籍和生活中的美好瞬间
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Color Selection */}
          <div className="space-y-2">
    <Label className="flex items-center gap-2">
      <Palette className="w-4 h-4" />
      选择颜色主题
    </Label>
    <div className="flex flex-wrap gap-2">
      {displayedColors.map((color) => (
                <Button
                  key={color.name}
                  type="button"
                  variant={selectedColor.name === color.name ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedColor(color)}
                  style={{
                    backgroundColor: selectedColor.name === color.name ? color.color : 'transparent',
                    borderColor: color.color,
                    color: selectedColor.name === color.name ? 'white' : 'inherit',
                  }}
                >
                  <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: color.color }} />
                  {color.name}
                </Button>
              ))}
            </div>
            {colors.length > 12 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAllColors(!showAllColors)}
                className="mt-2"
              >
                {showAllColors ? '收起' : `查看更多颜色 (${colors.length - 12})`}
              </Button>
            )}
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">标题</Label>
            <Input
              id="title"
              placeholder="给你的笔记起个标题..."
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">描述</Label>
            <Textarea
              id="description"
              placeholder="分享你的想法、感受或故事..."
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* Music */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Music className="w-4 h-4" />
              推荐音乐（可选）
            </Label>
            <Input
              placeholder="歌曲名称或歌手..."
              value={formData.music}
              onChange={(e) => setFormData({ ...formData, music: e.target.value })}
            />
          </div>

          {/* Book */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              推荐书籍（可选）
            </Label>
            <Input
              placeholder="书籍名称或作者..."
              value={formData.book}
              onChange={(e) => setFormData({ ...formData, book: e.target.value })}
            />
          </div>

          {/* Images */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              图片（可选）
            </Label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
              <ImageIcon className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                拖拽图片到此处或点击上传
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <Label>标签</Label>
            <div className="flex gap-2">
              <Input
                placeholder="添加标签..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
              />
              <Button type="button" variant="outline" onClick={handleAddTag}>
                添加
              </Button>
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="gap-1">
                    {tag}
                    <X
                      className="w-3 h-3 cursor-pointer"
                      onClick={() => handleRemoveTag(tag)}
                    />
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSubmit} disabled={!formData.title || !formData.description}>
              发布
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
