import { useState, useEffect } from 'react';

// Lightweight local storage hook to manage quiz state & profile
export function useStore() {
  const [store, setStore] = useState(() => {
    const saved = localStorage.getItem('zestara_store');
    return saved ? JSON.parse(saved) : {
      quizAnswers: {},
      profile: null,
      admin: {
        activeSubscribers: 142,
        todayDeliveries: 45,
        outstandingBalance: 1250,
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('zestara_store', JSON.stringify(store));
  }, [store]);

  const updateQuizAnswer = (stepId, answer) => {
    setStore(prev => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [stepId]: answer }
    }));
  };

  const saveProfile = (profile) => {
    setStore(prev => ({ ...prev, profile }));
  };

  const resetQuiz = () => {
    setStore(prev => ({ ...prev, quizAnswers: {}, profile: null }));
  };

  return {
    ...store,
    updateQuizAnswer,
    saveProfile,
    resetQuiz
  };
}
