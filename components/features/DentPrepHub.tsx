
import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Question, StudySession } from '../../types';
import { generatePrepQuest, startStudySession, generateVivaQuestion } from '../../services/geminiService';
import { Spinner } from '../common/Spinner';
import { BookText, ChevronLeft, Lightbulb, GraduationCap, Check, X, Bot, User, Send, Trophy, Swords, BrainCircuit, MessageSquare, ArrowRight, BookCopy, AlertTriangle } from 'lucide-react';
import type { Chat } from '@google/genai';


const StudySession: React.FC<{ question: Question; onBack: () => void }> = ({ question, onBack }) => {
    const [session, setSession] = useState<StudySession | null>(null);
    const [history, setHistory] = useState<{ role: 'user' | 'tutor', text: string }[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const init = async () => {
            setIsLoading(true);
            const newSession = await startStudySession(question);
            setSession(newSession);
            setHistory([{ role: 'tutor', text: newSession.initialResponse }]);
            setIsLoading(false);
        };
        init();
    }, [question]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history, isLoading]);

    const handleSend = async () => {
        if (!input.trim() || !session || isLoading) return;
        const userMessage = { role: 'user' as const, text: input };
        setHistory(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const response = await session.chat.sendMessage({ message: input });
        setHistory(prev => [...prev, { role: 'tutor', text: response.text }]);
        setIsLoading(false);
    };

    return (
        <div className="max-w-3xl mx-auto">
             <button onClick={onBack} className="flex items-center gap-1 text-brand-primary hover:underline mb-4 font-semibold text-sm"><ChevronLeft size={18} /> Back to Results</button>
             <div className="bg-surface-dark rounded-lg shadow-lg border border-border-dark flex flex-col h-[calc(100vh-12rem)]">
                 <div className="p-4 border-b border-border-dark">
                    <h3 className="font-bold text-text-primary-dark">Study Session</h3>
                    <p className="text-sm text-text-secondary-dark truncate">{question.questionText}</p>
                 </div>
                 <div className="flex-grow p-4 overflow-y-auto space-y-4">
                     {history.map((msg, i) => (
                         <div key={i} className={`flex items-start gap-3 ${msg.role === 'tutor' ? 'justify-start' : 'justify-end'}`}>
                             {msg.role === 'tutor' && <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0"><Bot size={18} className="text-white"/></div>}
                             <div className={`px-4 py-2 rounded-lg max-w-md shadow-sm whitespace-pre-wrap ${msg.role === 'tutor' ? 'bg-background-dark' : 'bg-brand-primary text-white'}`}>{msg.text}</div>
                             {msg.role === 'user' && <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0"><User size={18} className="text-brand-secondary"/></div>}
                         </div>
                     ))}
                     {isLoading && <div className="flex justify-start"><div className="px-4 py-2 rounded-lg bg-background-dark"><Spinner/></div></div>}
                     <div ref={messagesEndRef} />
                 </div>
                 <div className="p-4 border-t border-border-dark flex items-center gap-2">
                     <input value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend} placeholder="Ask a question or type your answer..." className="flex-1 bg-background-dark border border-border-dark rounded-full py-2 px-4 text-sm text-text-primary-dark"/>
                     <button onClick={handleSend} disabled={isLoading || !input} className="bg-brand-primary p-2.5 rounded-full text-white disabled:opacity-50"><Send size={18}/></button>
                 </div>
             </div>
        </div>
    );
};

const QuestionRepository: React.FC = () => {
    const [mode, setMode] = useState<'quest_config' | 'quest_active' | 'quest_results' | 'study_session'>('quest_config');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Quest states
    const [activeQuest, setActiveQuest] = useState<Question[] | null>(null);
    const [questAnswers, setQuestAnswers] = useState<(string | null)[]>([]);
    const [currentQuestIndex, setCurrentQuestIndex] = useState(0);

    // Study session state
    const [studyQuestion, setStudyQuestion] = useState<Question | null>(null);


    const handleStartQuest = async (topic: string, count: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const questions = await generatePrepQuest(topic, count);
            setActiveQuest(questions);
            setQuestAnswers(Array(questions.length).fill(null));
            setCurrentQuestIndex(0);
            setMode('quest_active');
        } catch (e: any) {
            setError(e.message || "Failed to generate quest.");
            setMode('quest_config');
        } finally {
            setIsLoading(false);
        }
    };

    const resetToConfig = () => {
        setMode('quest_config');
        setIsLoading(false);
        setError(null);
        setActiveQuest(null);
        setQuestAnswers([]);
        setCurrentQuestIndex(0);
        setStudyQuestion(null);
    };

    switch(mode) {
        case 'quest_config':
            return (
                 <div className="max-w-2xl mx-auto text-center">
                    {error && <div className="p-4 mb-4 bg-red-500/10 text-red-300 rounded-lg">{error}</div>}
                    <div className="bg-surface-dark p-6 rounded-lg space-y-4">
                        <input type="text" onChange={e => { /* state for this needs to be inside this component */ }} placeholder="Enter a dental topic (e.g., 'Class II Amalgam')" className="w-full bg-background-dark p-3 rounded-md border border-border-dark" />
                        <div>
                            <label className="block text-sm font-medium text-text-secondary-dark mb-2">Number of Questions: {5}</label>
                            <input type="range" min="5" max="20" step="5" defaultValue={5} className="w-full h-2 bg-background-dark rounded-lg appearance-none cursor-pointer" />
                        </div>
                        <button onClick={() => handleStartQuest('Class II Amalgam', 5)} disabled={isLoading} className="w-full bg-brand-primary text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50">
                            {isLoading ? <Spinner /> : <>Start Test <ArrowRight size={18}/></>}
                        </button>
                    </div>
                </div>
            );
        case 'quest_active': {
            if (!activeQuest) return null;
            const question = activeQuest[currentQuestIndex];
            const progress = ((currentQuestIndex + 1) / activeQuest.length) * 100;
            
            const handleAnswer = (answer: string) => {
                const newAnswers = [...questAnswers];
                newAnswers[currentQuestIndex] = answer;
                setQuestAnswers(newAnswers);
            };

            const handleNext = () => {
                if (currentQuestIndex < activeQuest.length - 1) {
                    setCurrentQuestIndex(prev => prev + 1);
                } else {
                    setMode('quest_results');
                }
            };

            return (
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl font-bold text-center mb-2">Test: {activeQuest[0].subject}</h2>
                    <p className="text-center text-text-secondary-dark mb-4">Question {currentQuestIndex + 1} of {activeQuest.length}</p>
                    <div className="w-full bg-surface-dark rounded-full h-2.5 mb-6"><div className="bg-brand-secondary h-2.5 rounded-full" style={{ width: `${progress}%` }}></div></div>
                    
                    <div className="bg-surface-dark p-6 rounded-lg border border-border-dark">
                        <p className="font-semibold text-lg text-text-primary-dark mb-6">{question.questionText}</p>
                        <div className="space-y-3">
                            {question.options?.map(opt => (
                                <button key={opt} onClick={() => handleAnswer(opt)} className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${questAnswers[currentQuestIndex] === opt ? 'bg-brand-primary/20 border-brand-primary' : 'bg-background-dark border-border-dark hover:border-slate-700'}`}>{opt}</button>
                            ))}
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <button onClick={handleNext} disabled={!questAnswers[currentQuestIndex]} className="bg-brand-primary text-white font-semibold py-3 px-8 rounded-lg disabled:opacity-50">
                            {currentQuestIndex === activeQuest.length - 1 ? 'Finish Test' : 'Next Question'}
                        </button>
                    </div>
                </div>
            );
        }
        case 'quest_results': {
            if (!activeQuest) return null;
            const score = activeQuest.reduce((acc, q, i) => acc + (q.answer === questAnswers[i] ? 1 : 0), 0);
            return (
                <div className="max-w-4xl mx-auto">
                    <div className="bg-surface-dark p-8 rounded-lg text-center mb-6">
                        <Trophy size={48} className="mx-auto text-brand-secondary mb-3"/>
                        <h2 className="text-3xl font-bold text-text-primary-dark">Test Complete!</h2>
                        <p className="text-6xl font-extrabold text-brand-primary my-4">{score} / {activeQuest.length}</p>
                        <p className="text-text-secondary-dark">You correctly answered {score} questions in the {activeQuest[0].subject} test.</p>
                        <button onClick={resetToConfig} className="mt-6 bg-brand-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-teal-500">Take Another Test</button>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold">Review Your Answers</h3>
                        {activeQuest.map((q, i) => {
                            const userAnswer = questAnswers[i];
                            const isCorrect = userAnswer === q.answer;
                            return (
                                <div key={q.id} className={`p-4 rounded-lg border-l-4 ${isCorrect ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'}`}>
                                    <p className="font-semibold text-text-primary-dark">{q.questionText}</p>
                                    <p className="text-sm mt-2">Your answer: <span className="font-mono p-1 rounded bg-black/20">{userAnswer || 'No answer'}</span></p>
                                    {!isCorrect && <p className="text-sm">Correct answer: <span className="font-mono p-1 rounded bg-black/20">{q.answer}</span></p>}
                                    <div className="mt-3 flex justify-end">
                                        <button onClick={() => { setStudyQuestion(q); setMode('study_session'); }} className="text-sm font-semibold text-brand-secondary hover:underline flex items-center gap-2"><BrainCircuit size={16}/> Enter Study Session</button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            );
        }
        case 'study_session':
             return studyQuestion && <StudySession question={studyQuestion} onBack={() => setMode('quest_results')} />;
        default: return null;
    }
};

const AIViva: React.FC = () => {
    const [vivaState, setVivaState] = useState<'config' | 'active' | 'feedback' | 'finished'>('config');
    const [topic, setTopic] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
    const [askedQuestionTexts, setAskedQuestionTexts] = useState<string[]>([]);
    const [userAnswer, setUserAnswer] = useState<string | null>(null);
    const [score, setScore] = useState({ correct: 0, total: 0 });

    const handleStart = async () => {
        if (!topic.trim()) return;
        setIsLoading(true);
        setError(null);
        setAskedQuestionTexts([]);
        setScore({ correct: 0, total: 0 });
        try {
            const question = await generateVivaQuestion(topic, []);
            setCurrentQuestion(question);
            setAskedQuestionTexts([question.questionText]);
            setVivaState('active');
        } catch (e: any) {
            setError(e.message || "Failed to start viva session.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleAnswer = (selectedOption: string) => {
        setUserAnswer(selectedOption);
        setScore(prev => ({
            total: prev.total + 1,
            correct: selectedOption === currentQuestion?.answer ? prev.correct + 1 : prev.correct
        }));
        setVivaState('feedback');
    };

    const handleNextQuestion = async () => {
        setIsLoading(true);
        setError(null);
        setUserAnswer(null);
        try {
            const nextQuestion = await generateVivaQuestion(topic, askedQuestionTexts);
            setCurrentQuestion(nextQuestion);
            setAskedQuestionTexts(prev => [...prev, nextQuestion.questionText]);
            setVivaState('active');
        } catch (e: any) {
            setError(e.message || "Failed to load the next question.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleEndSession = () => setVivaState('finished');
    const handleRestart = () => {
        setVivaState('config');
        setTopic('');
    };

    if (vivaState === 'config') {
        return (
            <div className="max-w-2xl mx-auto text-center">
                <div className="bg-surface-dark p-6 rounded-lg space-y-4">
                    <h3 className="text-xl font-bold">Start an AI Viva Session</h3>
                    {error && <div className="p-3 bg-red-500/10 text-red-300 rounded-lg">{error}</div>}
                    <input type="text" value={topic} onChange={e => setTopic(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleStart()} placeholder="Enter a dental topic (e.g., 'Oral Pathology')" className="w-full bg-background-dark p-3 rounded-md border border-border-dark" />
                    <button onClick={handleStart} disabled={isLoading || !topic.trim()} className="w-full bg-brand-secondary text-background-dark font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50">
                        {isLoading ? <Spinner /> : <>Start Viva <ArrowRight size={18}/></>}
                    </button>
                </div>
            </div>
        );
    }

    if (isLoading && vivaState === 'active') {
        return <div className="text-center p-12"><Spinner /><p className="mt-4 text-text-secondary-dark">Professor is preparing the next question...</p></div>;
    }
    
    if (vivaState === 'finished') {
        return (
             <div className="max-w-2xl mx-auto text-center bg-surface-dark p-8 rounded-lg">
                <Trophy size={48} className="mx-auto text-brand-secondary mb-3"/>
                <h2 className="text-3xl font-bold text-text-primary-dark">Viva Session Finished!</h2>
                <p className="text-5xl font-extrabold text-brand-primary my-4">{score.correct} / {score.total}</p>
                <p className="text-text-secondary-dark">Great work! Keep practicing to master the topic.</p>
                <button onClick={handleRestart} className="mt-6 bg-brand-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-teal-500">Start a New Viva</button>
            </div>
        )
    }

    if (!currentQuestion) return <div className="text-center p-12"><Spinner /></div>;

    const isCorrect = userAnswer === currentQuestion.answer;

    return (
        <div className="max-w-3xl mx-auto">
             <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Viva: {topic}</h2>
                <p className="font-semibold">Score: {score.correct}/{score.total}</p>
            </div>
            <div className="bg-surface-dark p-6 rounded-lg border border-border-dark">
                <p className="font-semibold text-lg text-text-primary-dark mb-6">Q{score.total + (vivaState === 'active' ? 1 : 0)}: {currentQuestion.questionText}</p>
                <div className="space-y-3">
                    {currentQuestion.options?.map(opt => {
                        let buttonClass = 'w-full text-left p-4 rounded-lg border-2 transition-colors ';
                        if (vivaState === 'feedback') {
                            if (opt === currentQuestion.answer) buttonClass += 'bg-green-500/20 border-green-500 text-green-300';
                            else if (opt === userAnswer) buttonClass += 'bg-red-500/20 border-red-500 text-red-300';
                            else buttonClass += 'bg-background-dark border-border-dark opacity-60';
                        } else {
                            buttonClass += 'bg-background-dark border-border-dark hover:border-slate-700';
                        }
                        return <button key={opt} onClick={() => handleAnswer(opt)} disabled={vivaState === 'feedback'} className={buttonClass}>{opt}</button>
                    })}
                </div>

                {vivaState === 'feedback' && (
                    <div className="mt-6 pt-4 border-t border-border-dark animate-fade-in">
                        <h4 className={`text-lg font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>{isCorrect ? 'Correct!' : 'Incorrect.'}</h4>
                        <p className="text-sm text-text-secondary-dark mt-2">{currentQuestion.modelAnswer}</p>
                        <div className="mt-4 flex justify-between items-center">
                             <button onClick={handleEndSession} className="text-sm font-semibold text-red-400 hover:underline">End Session</button>
                             <button onClick={handleNextQuestion} className="bg-brand-primary text-white font-semibold py-2 px-6 rounded-lg">Next Question &rarr;</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};


export const DentPrepHub: React.FC = () => {
    const [view, setView] = useState<'repository' | 'viva'>('repository');
    
    return (
        <div className="max-w-7xl mx-auto animate-fade-in">
             <div className="text-center mb-8">
                <h1 className="text-4xl font-extrabold text-text-primary-dark">Dent Prep Hub</h1>
                <p className="text-text-secondary-dark mt-2">Your AI-powered toolkit for mastering dental exams.</p>
            </div>
            
            <div className="flex justify-center border-b border-border-dark mb-6">
                <button onClick={() => setView('repository')} className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-t-lg transition-colors ${view === 'repository' ? 'bg-surface-dark text-brand-primary border-b-2 border-brand-primary' : 'text-text-secondary-dark hover:bg-border-dark'}`}>
                    <BookCopy size={18}/> Mock Tests
                </button>
                 <button onClick={() => setView('viva')} className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-t-lg transition-colors ${view === 'viva' ? 'bg-surface-dark text-brand-primary border-b-2 border-brand-primary' : 'text-text-secondary-dark hover:bg-border-dark'}`}>
                    <Swords size={18}/> AI Viva
                </button>
            </div>

            {view === 'repository' && <QuestionRepository />}
            {view === 'viva' && <AIViva />}
        </div>
    );
};
