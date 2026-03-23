import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Camera, MapPin, Heart, Sparkles } from 'lucide-react';
import type { DetailedColor } from '@/data/colors';
import { CameraColorRecognition } from './CameraColorRecognition';

interface ColorWalkHomeProps {
  colors: DetailedColor[];
  selectedColor: DetailedColor | null;
  onSelectColor: (color: DetailedColor) => void;
  onStartWalk: (color: DetailedColor) => void;
}

export function ColorWalkHome({
  colors,
  selectedColor,
  onSelectColor,
  onStartWalk,
}: ColorWalkHomeProps) {
  const [view, setView] = useState<'home' | 'camera'>('home');

  const handleColorIdentified = (color: DetailedColor, category: any) => {
    onSelectColor(color);
    onStartWalk(color);
  };

  if (view === 'camera') {
    return (
      <CameraColorRecognition
        onColorIdentified={handleColorIdentified}
        onStartWalk={onStartWalk}
      />
    );
  }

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
            让AI帮你发现生活中的色彩之美
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <Badge variant="outline" className="gap-2 px-4 py-2">
              <Camera className="w-3 h-3" />
              AI智能识别
            </Badge>
            <Badge variant="outline" className="gap-2 px-4 py-2">
              <MapPin className="w-3 h-3" />
              无需固定路线
            </Badge>
            <Badge variant="outline" className="gap-2 px-4 py-2">
              <Heart className="w-3 h-3" />
              治愈焦虑
            </Badge>
          </div>
        </div>
      </section>

      {/* Main Action */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex flex-col items-center gap-6">
          <button
            onClick={() => setView('camera')}
            className="group relative overflow-hidden rounded-2xl p-8 w-full max-w-lg cursor-pointer
              transition-all duration-300 ease-out
              hover:scale-105 hover:shadow-2xl
              bg-card border-2 border-primary/20 hover:border-primary"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Camera className="w-10 h-10 text-primary" />
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">开启相机识别</h2>
                <p className="text-muted-foreground">拍摄物体，AI会自动识别颜色并归类</p>
              </div>
            </div>
          </button>

          <div className="text-sm text-muted-foreground">
            或者手动选择颜色 ↓
          </div>

          {/* Color Selector */}
          <div className="w-full max-w-4xl">
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => {
                    onSelectColor(color);
                    onStartWalk(color);
                  }}
                  className={`
                    group relative overflow-hidden rounded-xl p-4 cursor-pointer
                    transition-all duration-300 ease-out
                    hover:scale-105 hover:shadow-xl
                    ${selectedColor?.id === color.id ? 'ring-2 ring-primary scale-105 shadow-xl' : 'hover:shadow-lg'}
                    bg-card border border-border
                  `}
                >
                  {/* Color Preview */}
                  <div
                    className="w-full h-20 rounded-lg mb-2 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: color.hex }}
                  />

                  {/* Color Info */}
                  <div>
                    <h3 className="text-sm font-medium text-center">{color.name}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
