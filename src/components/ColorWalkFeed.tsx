import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Note } from '@/types';
import {
  Heart,
  MessageSquare,
  Share2,
  Bookmark,
  MoreHorizontal,
  MapPin,
  Calendar,
  Music,
  BookOpen,
  Image as ImageIcon,
} from 'lucide-react';

interface ColorWalkFeedProps {
  notes: Note[];
  currentUser: any;
  onLike?: (noteId: string) => void;
  onComment?: (noteId: string, comment: string) => void;
}

export function ColorWalkFeed({
  notes,
  currentUser,
  onLike,
  onComment,
}: ColorWalkFeedProps) {
  const [likedNotes, setLikedNotes] = useState<Set<string>>(new Set());
  const [bookmarkedNotes, setBookmarkedNotes] = useState<Set<string>>(new Set());
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [expandedNotes, setExpandedNotes] = useState<Set<string>>(new Set());

  const handleLike = (noteId: string) => {
    const newLikedNotes = new Set(likedNotes);
    if (newLikedNotes.has(noteId)) {
      newLikedNotes.delete(noteId);
    } else {
      newLikedNotes.add(noteId);
    }
    setLikedNotes(newLikedNotes);
    onLike?.(noteId);
  };

  const handleBookmark = (noteId: string) => {
    const newBookmarkedNotes = new Set(bookmarkedNotes);
    if (newBookmarkedNotes.has(noteId)) {
      newBookmarkedNotes.delete(noteId);
    } else {
      newBookmarkedNotes.add(noteId);
    }
    setBookmarkedNotes(newBookmarkedNotes);
  };

  const handleComment = (noteId: string) => {
    const comment = commentInputs[noteId];
    if (comment?.trim()) {
      onComment?.(noteId, comment);
      setCommentInputs({ ...commentInputs, [noteId]: '' });
    }
  };

  const toggleExpand = (noteId: string) => {
    const newExpandedNotes = new Set(expandedNotes);
    if (newExpandedNotes.has(noteId)) {
      newExpandedNotes.delete(noteId);
    } else {
      newExpandedNotes.add(noteId);
    }
    setExpandedNotes(newExpandedNotes);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Stories Section */}
      <Card className="p-4">
        <ScrollArea className="w-full">
          <div className="flex gap-4 pb-2">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-1 flex-shrink-0">
                <div
                  className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-500"
                >
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <Avatar className="h-14 w-14 border-2 border-white">
                      <AvatarFallback
                        style={{
                          backgroundColor: ['#8b5cf6', '#3b82f6', '#ec4899', '#22c55e', '#f97316'][i % 5],
                        }}
                      >
                        {String.fromCharCode(65 + i)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">用户{i + 1}</span>
              </div>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* Feed Posts */}
      {notes.map((note) => (
        <Card key={note.id} className="overflow-hidden">
          {/* Post Header */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback
                  style={{
                    backgroundColor: note.user.id === '1' ? '#8b5cf6' : '#3b82f6',
                  }}
                >
                  {note.user.username[0].toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-sm">{note.user.username}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>城市漫步</span>
                  <span className="mx-1">·</span>
                  <Calendar className="w-3 h-3" />
                  <span>{new Date(note.createdAt).toLocaleDateString('zh-CN')}</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="w-5 h-5" />
            </Button>
          </div>

          {/* Post Images */}
          <div className="aspect-square bg-muted flex items-center justify-center relative">
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ backgroundColor: note.color }}
            >
              <div className="text-center text-white">
                <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-2xl font-bold mb-2">{note.colorName}</p>
                <p className="text-lg opacity-80">{note.title}</p>
              </div>
            </div>
          </div>

          {/* Post Actions */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleLike(note.id)}
                  className={likedNotes.has(note.id) ? 'text-red-500' : ''}
                >
                  <Heart
                    className={`w-6 h-6 ${likedNotes.has(note.id) ? 'fill-current' : ''}`}
                  />
                </Button>
                <Button variant="ghost" size="icon">
                  <MessageSquare className="w-6 h-6" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Share2 className="w-6 h-6" />
                </Button>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleBookmark(note.id)}
                className={bookmarkedNotes.has(note.id) ? 'text-primary' : ''}
              >
                <Bookmark
                  className={`w-6 h-6 ${bookmarkedNotes.has(note.id) ? 'fill-current' : ''}`}
                />
              </Button>
            </div>

            {/* Like Count */}
            <div className="mb-2">
              <p className="font-semibold text-sm">
                {note.likes + (likedNotes.has(note.id) ? 1 : 0)} 次赞
              </p>
            </div>

            {/* Caption */}
            <div className="mb-3">
              <p className="text-sm">
                <span className="font-semibold mr-2">{note.user.username}</span>
                {note.description}
              </p>
              {note.description.length > 100 && !expandedNotes.has(note.id) && (
                <button
                  onClick={() => toggleExpand(note.id)}
                  className="text-muted-foreground text-sm mt-1 hover:text-foreground"
                >
                  更多
                </button>
              )}
            </div>

            {/* Tags */}
            {note.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {note.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Music and Book */}
            {(note.music || note.book) && (
              <div className="flex flex-wrap gap-2 mb-3">
                {note.music && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                    <Music className="w-3 h-3" />
                    <span className="truncate max-w-[200px]">{note.music}</span>
                  </div>
                )}
                {note.book && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                    <BookOpen className="w-3 h-3" />
                    <span className="truncate max-w-[200px]">{note.book}</span>
                  </div>
                )}
              </div>
            )}

            {/* Comments */}
            <div className="mb-3">
              <button className="text-muted-foreground text-sm hover:text-foreground">
                查看全部 0 条评论
              </button>
            </div>

            {/* Comment Input */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="添加评论..."
                value={commentInputs[note.id] || ''}
                onChange={(e) =>
                  setCommentInputs({ ...commentInputs, [note.id]: e.target.value })
                }
                className="flex-1 text-sm bg-transparent focus:outline-none"
                onKeyPress={(e) => e.key === 'Enter' && handleComment(note.id)}
              />
              <Button
                variant="ghost"
                size="sm"
                className="text-primary"
                onClick={() => handleComment(note.id)}
                disabled={!commentInputs[note.id]?.trim()}
              >
                发布
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
