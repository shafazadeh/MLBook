import React from 'react';

export interface Lesson {
  id: string;
  number: number;
  title: string;
  groupId: string;
  content: () => React.ReactNode;
}

export interface LessonGroup {
  id: string;
  title: string;
}
