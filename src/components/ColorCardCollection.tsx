import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Trophy, Star, Lock } from 'lucide-react';

interface ColorCard {
  id: string;
  color: string;
  name: string;
  rarity: 'common' | 'rare' | 'legendary';
  unlocked: boolean;
  unlockedAt?: string;
}

interface ColorCardCollectionProps {
  cards: ColorCard[];
}

const rarityConfig = {
  common: {
    label: '普通',
    bgColor: 'bg-slate-100',
    textColor: 'text-slate-600',
    icon: null,
  },
  rare: {
    label: '稀有',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-600',
    icon: <Sparkles className="w-3 h-3" />,
  },
  legendary: {
    label: '传说',
    bgColor: 'bg-gradient-to-br from-yellow-100 to-orange-100',
    textColor: 'text-orange-600',
    icon: <Trophy className="w-3 h-3" />,
  },
};

export function ColorCardCollection({ cards }: ColorCardCollectionProps) {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  const filteredCards = cards.filter(card => {
    if (filter === 'all') return true;
    if (filter === 'unlocked') return card.unlocked;
    if (filter === 'locked') return !card.unlocked;
    return true;
  });

  const unlockedCount = cards.filter(c => c.unlocked).length;
  const completionRate = Math.round((unlockedCount / cards.length) * 100);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b px-4 py-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              色卡收藏
            </h1>
            <p className="text-muted-foreground text-lg">
              收集你的 ColorWalk 成就
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5">
              <p className="text-3xl font-bold text-purple-600">{unlockedCount}</p>
              <p className="text-sm text-muted-foreground">已解锁</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-pink-500/10 to-pink-500/5">
              <p className="text-3xl font-bold text-pink-600">{cards.length - unlockedCount}</p>
              <p className="text-sm text-muted-foreground">待解锁</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-orange-500/10 to-orange-500/5">
              <p className="text-3xl font-bold text-orange-600">{completionRate}%</p>
              <p className="text-sm text-muted-foreground">完成度</p>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex justify-center gap-2">
            <Button
              variant={filter === 'all' ? 'default' : 'ghost'}
              onClick={() => setFilter('all')}
            >
              全部 ({cards.length})
            </Button>
            <Button
              variant={filter === 'unlocked' ? 'default' : 'ghost'}
              onClick={() => setFilter('unlocked')}
            >
              已解锁 ({unlockedCount})
            </Button>
            <Button
              variant={filter === 'locked' ? 'default' : 'ghost'}
              onClick={() => setFilter('locked')}
            >
              未解锁 ({cards.length - unlockedCount})
            </Button>
          </div>
        </div>
      </div>

      {/* Card Grid */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredCards.map((card) => {
            const config = rarityConfig[card.rarity];
            return (
              <Card
                key={card.id}
                className={`
                  relative overflow-hidden transition-all duration-300
                  hover:scale-105 hover:shadow-2xl
                  ${card.unlocked ? '' : 'opacity-50 grayscale'}
                `}
              >
                <CardContent className="p-4">
                  {/* Color Preview */}
                  <div
                    className="w-full aspect-square rounded-2xl mb-3 relative"
                    style={{ backgroundColor: card.color }}
                  >
                    {!card.unlocked && (
                      <div className="absolute inset-0 bg-black/20 rounded-2xl flex items-center justify-center">
                        <Lock className="w-8 h-8 text-white/80" />
                      </div>
                    )}
                  </div>

                  {/* Card Info */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{card.name}</h3>
                      <Badge
                        className={`${config.bgColor} ${config.textColor} gap-1`}
                      >
                        {config.icon}
                        {config.label}
                      </Badge>
                    </div>

                    {card.unlocked && card.unlockedAt && (
                      <p className="text-xs text-muted-foreground">
                        解锁于 {new Date(card.unlockedAt).toLocaleDateString('zh-CN')}
                      </p>
                    )}

                    {card.unlocked && (
                      <div className="flex items-center gap-1 text-xs text-yellow-600">
                        {[...Array(3)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3 h-3 fill-current"
                            fill={i < 3 ? 'currentColor' : 'none'}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredCards.length === 0 && (
          <div className="text-center py-20">
            <Sparkles className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-xl text-muted-foreground">
              暂无色卡，开始你的第一次 ColorWalk 吧！
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
