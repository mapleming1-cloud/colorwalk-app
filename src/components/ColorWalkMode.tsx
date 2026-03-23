import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, MapPin, Sparkles, Heart, ArrowRight } from 'lucide-react';
import type { DetailedColor } from '@/data/colors';

interface ColorWalkModeProps {
  colors: DetailedColor[];
  onSelectColor: (color: DetailedColor) => void;
  onStartWalk: (color: DetailedColor) => void;
}

export function ColorWalkMode({ colors, onSelectColor, onStartWalk }: ColorWalkModeProps) {
  const [selectedColor, setSelectedColor] = useState<DetailedColor | null>(null);

  const handleColorClick = (color: DetailedColor) => {
    setSelectedColor(color);
    onSelectColor(color);
  };

  const handleStartWalk = () => {
    if (selectedColor) {
      onStartWalk(selectedColor);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-orange-500/5" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">开启你的色彩之旅</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif' }}>
            ColorWalk
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            选择一种颜色，走出房门，去发现城市里隐藏的色彩之美
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <Badge variant="outline" className="gap-2 px-4 py-2">
              <MapPin className="w-3 h-3" />
              无需固定路线
            </Badge>
            <Badge variant="outline" className="gap-2 px-4 py-2">
              <Heart className="w-3 h-3" />
              治愈焦虑
            </Badge>
            <Badge variant="outline" className="gap-2 px-4 py-2">
              <Sparkles className="w-3 h-3" />
              发现美好
            </Badge>
          </div>
        </div>
      </section>

      {/* Color Selector */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">选择今天的颜色</h2>
          <p className="text-muted-foreground">点击颜色卡片，开始你的 ColorWalk</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {colors.map((color) => (
            <div
              key={color.id}
              onClick={() => handleColorClick(color)}
              className={`
                group relative overflow-hidden rounded-2xl p-6 cursor-pointer
                transition-all duration-300 ease-out
                hover:scale-105 hover:shadow-2xl
                ${selectedColor?.id === color.id ? 'ring-4 ring-primary scale-105 shadow-2xl' : 'hover:shadow-xl'}
              `}
              style={{
                backgroundColor: `${color.hex}08`,
                border: `1px solid ${color.hex}20`,
              }}
            >
              {/* Color Preview */}
              <div
                className="w-full h-32 rounded-xl mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: color.hex }}
              />

              {/* Color Info */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">{color.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {color.description}
                </p>

                {/* Mood Tags */}
                <div className="flex flex-wrap gap-1">
                  {color.mood.slice(0, 2).map((mood, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {mood}
                    </Badge>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
                  <span>{color.noteCount} 次漫步</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>

              {/* Selection Indicator */}
              {selectedColor?.id === color.id && (
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                  <Play className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Bar */}
        {selectedColor && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
            <div className="bg-background/95 backdrop-blur-lg border rounded-2xl p-4 shadow-2xl flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl"
                  style={{ backgroundColor: selectedColor.hex }}
                />
                <div>
                  <p className="font-semibold">{selectedColor.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedColor.noteCount} 人已选择
                  </p>
                </div>
              </div>
              <Button
                size="lg"
                onClick={handleStartWalk}
                className="gap-2 min-w-[160px]"
              >
                <Play className="w-5 h-5" />
                开始 ColorWalk
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
