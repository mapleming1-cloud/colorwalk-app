import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Camera, ChevronLeft, ChevronRight, Check, X } from 'lucide-react';
import type { DetailedColor } from '@/data/colors';
import { colorCategories } from '@/data/colors';

interface ColorPaletteProps {
  colors: DetailedColor[];
  selectedColor: string | null;
  onSelectColor: (color: string) => void;
}

export function ColorPalette({ colors, selectedColor, onSelectColor }: ColorPaletteProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // 按分类分组颜色
  const groupedColors = colors.reduce((acc, color) => {
    const categoryId = color.id.split('-')[0];
    if (!acc[categoryId]) {
      acc[categoryId] = [];
    }
    acc[categoryId].push(color);
    return acc;
  }, {} as Record<string, DetailedColor[]>);

  const categories = Object.keys(groupedColors);

  const handleCategoryClick = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  const handleColorClick = (hex: string) => {
    if (selectedColor === hex) {
      onSelectColor(null);
    } else {
      onSelectColor(hex);
    }
  };

  return (
    <div className="space-y-6">
      {/* 分类选择 */}
      <div>
        <h3 className="text-lg font-semibold mb-3">选择颜色系</h3>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {categories.map((categoryId) => {
            const categoryColors = groupedColors[categoryId];
            const firstColor = categoryColors[0];
            const isSelected = selectedCategory === categoryId;

            return (
              <button
                key={categoryId}
                onClick={() => handleCategoryClick(categoryId)}
                className={`
                  group relative overflow-hidden rounded-2xl p-4
                  transition-all duration-300 ease-out
                  hover:scale-105 hover:shadow-lg
                  ${isSelected ? 'ring-4 ring-primary scale-105 shadow-xl' : 'hover:shadow-lg'}
                  bg-card border border-border
                `}
              >
                {/* 颜色预览 */}
                <div
                  className="w-full h-20 rounded-xl mb-3 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${firstColor.hex}, ${categoryColors[categoryColors.length - 1]?.hex || firstColor.hex})`,
                  }}
                />

              {/* 分类名称 */}
              <div className="text-center">
                <p className="font-medium text-sm mb-1">{colorCategories.find(cat => cat.id === categoryId)?.name || categoryId}</p>
                <p className="text-xs text-muted-foreground">{categoryColors.length} 种颜色</p>
              </div>

                {/* 展开指示器 */}
                {isSelected ? (
                  <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                ) : (
                  <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-3 h-3" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 展开的颜色列表 */}
      {selectedCategory && (
        <div className="animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={() => setSelectedCategory(null)}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              返回分类
            </button>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {groupedColors[selectedCategory].map((color) => (
              <button
                key={color.id}
                onClick={() => handleColorClick(color.hex)}
                className={`
                  group relative overflow-hidden rounded-2xl p-4 text-left
                  transition-all duration-300 ease-out
                  hover:scale-105 hover:shadow-xl
                  ${selectedColor === color.hex ? 'ring-4 ring-primary scale-105 shadow-xl' : 'ring-2 ring-border hover:shadow-lg'}
                  bg-card border border-border
                `}
              >
                {/* 颜色预览 */}
                <div
                  className="w-full h-20 rounded-xl mb-3 transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: color.hex }}
                />

                {/* 颜色名称和描述 */}
                <div className="space-y-1">
                  <p className="font-semibold text-sm">{color.name}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-tight">
                    {color.description}
                  </p>
                </div>

                {/* 选中指示器 */}
                {selectedColor === color.hex ? (
                  <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                    <Check className="w-3 h-3" />
                  </div>
                ) : null}
              </button>
            ))}
          </div>

          <div className="mt-4 p-4 bg-muted/50 rounded-xl">
            {selectedColor ? (() => {
              const selected = groupedColors[selectedCategory].find(c => c.hex === selectedColor);
              return (
                <>
                  <p className="text-sm text-muted-foreground mb-2">
                    已选择: <span className="font-semibold text-foreground">{selected?.name || '未知'}</span>
                  </p>
                  {selected && (
                    <div className="flex items-start gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex-shrink-0"
                        style={{ backgroundColor: selected.hex }}
                      />
                      <div className="flex-1">
                        <p className="text-sm text-foreground mb-1">{selected.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {selected.imageKeywords.slice(0, 3).map((keyword, index) => (
                            <span key={index} className="px-2 py-1 bg-background rounded-full text-xs text-muted-foreground">
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              );
            })() : (
              <p className="text-sm text-muted-foreground">
                点击颜色卡片进行选择
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
