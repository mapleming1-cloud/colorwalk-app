import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CreateNoteDialog } from './CreateNoteDialog';
import { NoteCard } from './NoteCard';
import { ColorCardCollection } from './ColorCardCollection';
import { ColorPalette } from './ColorPalette';
import type { DetailedColor } from '@/data/colors';
import type { Note } from '@/types';
import { Music, Home, Image, Search, TrendingUp, Palette } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface ColorTalkMainProps {
  notes: Note[];
  colors: DetailedColor[];
  onCreateNote: (noteData: any) => void;
  currentUser: any;
  subView: 'feed' | 'music' | 'palette' | 'collection';
  onSubViewChange: (view: 'feed' | 'music' | 'palette' | 'collection') => void;
}

type SubView = 'feed' | 'music' | 'palette' | 'collection';

export function ColorTalkMain({
  notes,
  colors,
  onCreateNote,
  currentUser,
  subView,
  onSubViewChange,
}: ColorTalkMainProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  // 过滤笔记（根据搜索和当前视图）
  const filteredNotes = notes.filter(note => {
    const matchesSearch = searchQuery === '' ||
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    // 在音乐视图中只显示音乐相关的笔记，在颜色视图中根据选择的颜色过滤
    let matchesView = subView === 'feed' || (subView === 'music' && note.type === 'music');
    if (subView === 'palette' && selectedColor) {
      matchesView = note.color === selectedColor;
    } else if (subView === 'palette' && !selectedColor) {
      matchesView = true; // 未选择颜色时显示所有
    }

    return matchesSearch && matchesView;
  });

  return (
    <div className="w-full">
      {/* 搜索栏 */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b mb-6">
        <div className="container mx-auto px-4 py-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="搜索笔记、音乐、颜色..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-muted/50 border-muted"
            />
          </div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="container mx-auto px-4 pb-20">
        {/* 推荐/Feed 视图 */}
        {subView === 'feed' && (
          <div className="max-w-4xl mx-auto">
            {/* 发布按钮 */}
            <div className="mb-6 flex justify-end">
              <CreateNoteDialog
                colors={colors}
                onCreateNote={onCreateNote}
              />
            </div>

            {/* 笔记流 */}
            {filteredNotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNotes.map((note) => (
                  <NoteCard key={note.id} note={note} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <TrendingUp className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">暂无内容</h3>
                <p className="text-muted-foreground mb-6">
                  {searchQuery ? '没有找到相关内容' : '成为第一个发布笔记的人吧！'}
                </p>
                {currentUser && (
                  <CreateNoteDialog colors={colors} onCreateNote={onCreateNote} />
                )}
              </div>
            )}
          </div>
        )}

        {/* 颜色/选择颜色视图 */}
        {subView === 'palette' && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold mb-2">选择颜色</h2>
                <p className="text-muted-foreground">选择一个颜色，查看相关笔记</p>
              </div>
              <CreateNoteDialog colors={colors} onCreateNote={onCreateNote} />
            </div>

            {/* 颜色选择器 */}
            <div className="mb-8">
              <ColorPalette
                colors={colors}
                selectedColor={selectedColor}
                onSelectColor={setSelectedColor}
              />
            </div>

            {/* 选定颜色的笔记列表 */}
            {filteredNotes.length > 0 ? (
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  {selectedColor ? '相关笔记' : '全部笔记'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredNotes.map((note) => (
                    <NoteCard key={note.id} note={note} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-20">
                <Palette className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">暂无笔记</h3>
                <p className="text-muted-foreground mb-6">
                  {selectedColor ? '没有相关颜色的笔记' : '发布你的第一个笔记吧！'}
                </p>
                <CreateNoteDialog colors={colors} onCreateNote={onCreateNote} />
              </div>
            )}
          </div>
        )}

        {/* 音乐视图 */}
        {subView === 'music' && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold mb-2">音乐分享</h2>
                <p className="text-muted-foreground">发现并分享你喜欢的音乐</p>
              </div>
              <CreateNoteDialog colors={colors} onCreateNote={onCreateNote} />
            </div>

            {/* 音乐推荐分类 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { name: '今日热门', icon: '🔥' },
                { name: '心情', icon: '😊' },
                { name: '工作', icon: '💼' },
                { name: '运动', icon: '🏃' },
                { name: '放松', icon: '🧘' },
                { name: '浪漫', icon: '💕' },
                { name: '夜晚', icon: '🌙' },
                { name: '回忆', icon: '📸' },
              ].map((category) => (
                <button
                  key={category.name}
                  className="flex items-center gap-2 p-4 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all"
                >
                  <span className="text-2xl">{category.icon}</span>
                  <span className="font-medium">{category.name}</span>
                </button>
              ))}
            </div>

            {/* 音乐笔记列表 */}
            {filteredNotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNotes.map((note) => (
                  <NoteCard key={note.id} note={note} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <Music className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">暂无音乐内容</h3>
                <p className="text-muted-foreground mb-6">分享你喜欢的音乐吧！</p>
                <CreateNoteDialog colors={colors} onCreateNote={onCreateNote} />
              </div>
            )}
          </div>
        )}

        {/* 色卡收藏视图 */}
        {subView === 'collection' && (
          <ColorCardCollection
            cards={colors.map(c => ({
              id: c.id,
              color: c.hex,
              name: c.name,
              rarity: Math.random() > 0.7 ? 'rare' : 'common',
              unlocked: Math.random() > 0.5,
              unlockedAt: Math.random() > 0.5 ? new Date().toISOString() : undefined,
            }))}
          />
        )}
      </div>
    </div>
  );
}
