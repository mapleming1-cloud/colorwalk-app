import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, Heart, Image as ImageIcon } from 'lucide-react';
import type { DetailedColor } from '@/data/colors';

interface ColorDetailSidebarProps {
  color: DetailedColor | null;
  position: { x: number; y: number };
  visible: boolean;
  onClose: () => void;
}

export function ColorDetailSidebar({ color, position, visible, onClose }: ColorDetailSidebarProps) {
  if (!visible || !color) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />
      <div
        className="fixed top-0 right-0 h-full w-96 bg-background border-l shadow-2xl z-50 overflow-y-auto transition-all duration-300 ease-in-out"
        style={{
          transform: visible ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {/* Header */}
        <div className="p-6 border-b">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-4">
            {/* Color Preview */}
            <div
              className="w-full h-32 rounded-xl shadow-lg"
              style={{ backgroundColor: color.color }}
            >
              <div className="h-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold drop-shadow-lg">
                  {color.name}
                </span>
              </div>
            </div>

            {/* Color Info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">{color.name}</h2>
                <span className="text-sm text-muted-foreground font-mono">
                  {color.hex}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Heart className="w-4 h-4" />
                <span>{color.noteCount} 篇笔记</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">颜色描述</h3>
            <p className="text-muted-foreground leading-relaxed">
              {color.description}
            </p>
          </div>

          {/* Mood */}
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">相关心情</h3>
            <div className="flex flex-wrap gap-2">
              {color.mood.map((m, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-3 py-1 text-sm"
                >
                  {m}
                </Badge>
              ))}
            </div>
          </div>

          {/* Image Keywords */}
          <div className="space-y-2">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <ImageIcon className="w-5 h-5" />
              相关图片
            </h3>
            <div className="space-y-3">
              {color.imageKeywords.map((keyword, index) => (
                <div
                  key={index}
                  className="relative group cursor-pointer overflow-hidden rounded-lg"
                  style={{
                    backgroundColor: color.color,
                    opacity: 0.6 + (index * 0.1),
                  }}
                >
                  <div className="aspect-square flex items-center justify-center">
                    <div className="text-center text-white">
                      <ImageIcon className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm font-medium">{keyword}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                    <Button variant="secondary" size="sm">
                      查找相关笔记
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Color Family */}
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">同色系推荐</h3>
            <div className="flex gap-2">
              <Badge variant="outline">浅色</Badge>
              <Badge variant="outline">中色</Badge>
              <Badge variant="outline">深色</Badge>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-4 border-t">
            <Button
              className="w-full"
              style={{
                backgroundColor: color.color,
                color: 'white',
              }}
            >
              查看此颜色的笔记
            </Button>
            <Button variant="outline" className="w-full">
              使用此颜色发布笔记
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
