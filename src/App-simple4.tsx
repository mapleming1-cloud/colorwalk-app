import { useState } from 'react';
import { ColorPalette } from './components/ColorPalette';
import { NoteCard } from './components/NoteCard';

const mockColors = [
  {
    id: '1',
    color: '#3b82f6',
    name: '蓝色',
    hex: '#3B82F6',
    noteCount: 42,
    description: '测试颜色',
    imageKeywords: [],
    mood: [],
  },
];

const mockNote = {
    id: '1',
    color: '#3b82f6',
    colorName: '蓝色',
    title: '测试笔记',
    description: '这是一个测试笔记',
    images: [],
    createdAt: new Date().toISOString(),
    likes: 0,
    tags: [],
    user: {
      id: '1',
      username: 'test',
      phone: '123456',
      phoneVerified: true,
      emailVerified: true,
      createdAt: new Date().toISOString(),
    },
  };

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 p-8">
      <h1>测试ColorPalette和NoteCard</h1>
      <ColorPalette
        colors={mockColors}
        selectedColor={null}
        onSelectColor={() => console.log('select')}
        onColorHover={() => console.log('hover')}
      />
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <NoteCard note={mockNote} />
      </div>
    </div>
  );
}

export default App;