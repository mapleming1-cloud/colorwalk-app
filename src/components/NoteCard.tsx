import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Note } from '@/types';
import { Heart, Image as ImageIcon, Music, BookOpen } from 'lucide-react';

interface NoteCardProps {
  note: Note;
}

export function NoteCard({ note }: NoteCardProps) {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div 
        className="h-3 w-full"
        style={{ backgroundColor: note.color }}
      />
      <CardContent className="p-5">
        {/* Header with color and user */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium"
              style={{ backgroundColor: note.color }}
            >
              {note.user.username[0].toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-sm">{note.user.username}</p>
              <p className="text-xs text-muted-foreground">
                {note.user.mbti && <span>{note.user.mbti}</span>}
                {note.user.mbti && note.user.zodiac && <span> · </span>}
                {note.user.zodiac && <span>{note.user.zodiac}</span>}
              </p>
            </div>
          </div>
          <Badge variant="secondary" style={{ color: note.color, borderColor: note.color }}>
            {note.colorName}
          </Badge>
        </div>

        {/* Title and Description */}
        <h3 className="font-semibold text-lg mb-2">{note.title}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {note.description}
        </p>

        {/* Images Grid */}
        {note.images.length > 0 && (
          <div className={`grid gap-2 mb-4 ${note.images.length === 1 ? 'grid-cols-1' : note.images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
            {note.images.slice(0, 3).map((_, index) => (
              <div
                key={index}
                className="aspect-square rounded-lg bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center overflow-hidden"
              >
                <ImageIcon className="w-6 h-6 text-muted-foreground" />
              </div>
            ))}
          </div>
        )}

        {/* Music and Book */}
        {(note.music || note.book) && (
          <div className="flex gap-2 mb-4">
            {note.music && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                <Music className="w-3 h-3" />
                <span className="truncate max-w-[120px]">{note.music}</span>
              </div>
            )}
            {note.book && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                <BookOpen className="w-3 h-3" />
                <span className="truncate max-w-[120px]">{note.book}</span>
              </div>
            )}
          </div>
        )}

        {/* Tags */}
        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {note.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Heart className="w-4 h-4" />
            <span>{note.likes}</span>
          </div>
          <span className="text-xs text-muted-foreground">
            {new Date(note.createdAt).toLocaleDateString('zh-CN')}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
