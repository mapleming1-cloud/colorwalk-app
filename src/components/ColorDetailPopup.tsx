import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, Heart, Image as ImageIcon } from 'lucide-react';
import type { DetailedColor } from '@/data/colors';
import { useEffect, useState } from 'react';

interface ColorDetailPopupProps {
  color: DetailedColor | null;
  position: { x: number; y: number };
  visible: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function ColorDetailPopup({ color, position, visible, onClose, onMouseEnter, onMouseLeave }: ColorDetailPopupProps) {
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (visible && color) {
      const popupWidth = 320;
      const popupHeight = 400;
      const padding = 20;

      let x = position.x + 20;
      let y = position.y + 20;

      if (x + popupWidth > window.innerWidth - padding) {
        x = position.x - popupWidth - 20;
      }

      if (y + popupHeight > window.innerHeight - padding) {
        y = window.innerHeight - popupHeight - padding;
      }

      setPopupPosition({ x: Math.max(padding, x), y: Math.max(padding, y) });
    }
  }, [position, visible, color]);

  if (!visible || !color) return null;

  return (
    <div
      className="fixed z-50 w-80 bg-background border shadow-2xl rounded-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      style={{
        left: popupPosition.x,
        top: popupPosition.y,
        maxHeight: '85vh',
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Header */}
      <div className="relative">
        <div
          className="h-32 w-full"
          style={{ backgroundColor: color.color }}
        >
          <div className="h-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold drop-shadow-lg">
              {color.name}
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="absolute top-2 right-2 p-1.5 bg-black/30 hover:bg-black/50 rounded-full transition-colors"
        >
          <X className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4 overflow-y-auto" style={{ maxHeight: 'calc(85vh - 128px)' }}>
        {/* Color Info */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-lg font-bold">{color.name}</h2>
            <span className="text-xs text-muted-foreground font-mono">
              {color.hex}
            </span>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Heart className="w-4 h-4" />
            <span>{color.noteCount}</span>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <h3 className="font-semibold text-sm">颜色描述</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {color.description}
          </p>
        </div>

        {/* Mood */}
        <div className="space-y-1.5">
          <h3 className="font-semibold text-sm">相关心情</h3>
          <div className="flex flex-wrap gap-1.5">
            {color.mood.slice(0, 4).map((m, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="px-2 py-0.5 text-xs"
              >
                {m}
              </Badge>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2 border-t">
          <Button
            className="w-full h-8 text-sm"
            style={{
              backgroundColor: color.color,
              color: 'white',
            }}
          >
            查看此颜色的笔记
          </Button>
        </div>
      </div>
    </div>
  );
}
