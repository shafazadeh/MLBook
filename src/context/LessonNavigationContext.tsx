import React, { createContext, useContext } from 'react';

interface LessonNavigationContextValue {
  goToLesson: (lessonId: string) => void;
  goToMathTopic: (mathTopicId: string) => void;
}

const LessonNavigationContext = createContext<LessonNavigationContextValue>({
  goToLesson: () => {},
  goToMathTopic: () => {},
});

export const LessonNavigationProvider: React.FC<{
  goToLesson: (lessonId: string) => void;
  goToMathTopic: (mathTopicId: string) => void;
  children: React.ReactNode;
}> = ({ goToLesson, goToMathTopic, children }) => (
  <LessonNavigationContext.Provider value={{ goToLesson, goToMathTopic }}>
    {children}
  </LessonNavigationContext.Provider>
);

export const useLessonNavigation = () => useContext(LessonNavigationContext);
