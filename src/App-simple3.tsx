import { useState } from 'react';
import { CreateNoteDialog } from './components/CreateNoteDialog';
import type { Note, User } from './types';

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

function App() {
  const handleCreateNote = (noteData: any) => {
    console.log('Create note:', noteData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 p-8">
      <h1>测试CreateNoteDialog</h1>
      <CreateNoteDialog
        colors={mockColors}
        onCreateNote={handleCreateNote}
      />
    </div>
  );
}

export default App;