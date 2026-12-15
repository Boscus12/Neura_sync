import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './MonaChat.css';

const API_URL = process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:5000/api';

const getInitialMessage = (role, name) => {
    if (role === 'patient') {
        return `Hi${name ? ` ${name}` : ''}! I’m Mona, your NeuraSync guide. I can help you review your current dashboard snapshot, find resources, or prepare for your next session.`;
    }
    if (role === 'therapist') {
        return `Hello${name ? ` Dr. ${name}` : ''}! I’m Mona. I can help you review your patient list, upcoming appointments, and practice resources from the dashboard.`;
    }
    return 'Hi! I’m Mona, NeuraSync’s guide. I can help you understand our therapy options, privacy, and how to get started.';
};

const MonaChat = () => {
    const { user, isPatient, isTherapist } = useAuth();
    const role = isPatient ? 'patient' : isTherapist ? 'therapist' : 'guest';
    const name = user?.fullName?.split(' ')[0] || '';
    const [isOpen, setIsOpen] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [draft, setDraft] = useState('');
    const [messages, setMessages] = useState(() => [
        { id: 'welcome', sender: 'mona', text: getInitialMessage(role, name) }
    ]);
    const messageEndRef = useRef(null);

    useEffect(() => {
        setMessages([{ id: 'welcome', sender: 'mona', text: getInitialMessage(role, name) }]);
    }, [role, name]);

    useEffect(() => {
        messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isOpen]);

    useEffect(() => {
        const closeOnEscape = (event) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        document.addEventListener('keydown', closeOnEscape);
        return () => document.removeEventListener('keydown', closeOnEscape);
    }, []);

    const quickPrompts = role === 'patient'
        ? ['How am I progressing?', 'When is my next session?', 'Show helpful articles']
        : role === 'therapist'
            ? ['Review my patients', 'Show upcoming appointments', 'Find practice resources']
            : ['What is NeuraSync?', 'How do I get started?', 'What services are available?'];

    const sendMessage = async (text) => {
        const content = text.trim();
        if (!content || isSending) return;

        setDraft('');
        setMessages((current) => [
            ...current,
            { id: `user-${Date.now()}`, sender: 'user', text: content }
        ]);
        setIsSending(true);

        try {
            const response = await axios.post(`${API_URL}/mona/chat`, {
                message: content,
                role,
                name
            });
            setMessages((current) => [
                ...current,
                { id: `mona-${Date.now()}`, sender: 'mona', text: response.data.reply }
            ]);
        } catch (error) {
            setMessages((current) => [
                ...current,
                {
                    id: `mona-${Date.now()}`,
                    sender: 'mona',
                    text: 'I’m having trouble reaching NeuraSync right now. I’m not a substitute for professional care. If you are in immediate danger or crisis, contact local emergency services.'
                }
            ]);
        } finally {
            setIsSending(false);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        sendMessage(draft);
    };

    return (
        <div className="mona-chat">
            {isOpen && (
                <section className="mona-panel" aria-label="Chat with Mona" aria-live="polite">
                    <header className="mona-header">
                        <div className="mona-heading">
                            <span className="mona-avatar" aria-hidden="true">M</span>
                            <div>
                                <strong>Mona</strong>
                                <span>NeuraSync assistant</span>
                            </div>
                        </div>
                        <button
                            className="mona-close"
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close Mona chat"
                        >
                            ×
                        </button>
                    </header>

                    <div className="mona-messages">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`mona-message ${message.sender === 'user' ? 'mona-message-user' : 'mona-message-mona'}`}
                            >
                                {message.text}
                            </div>
                        ))}
                        {isSending && (
                            <div className="mona-message mona-message-mona mona-typing" aria-label="Mona is typing">
                                <span /><span /><span />
                            </div>
                        )}
                        <div ref={messageEndRef} />
                    </div>

                    <div className="mona-prompts" aria-label="Suggested questions">
                        {quickPrompts.map((prompt) => (
                            <button type="button" key={prompt} onClick={() => sendMessage(prompt)}>
                                {prompt}
                            </button>
                        ))}
                    </div>

                    <form className="mona-form" onSubmit={handleSubmit}>
                        <label className="sr-only" htmlFor="mona-message">Message Mona</label>
                        <input
                            id="mona-message"
                            value={draft}
                            onChange={(event) => setDraft(event.target.value)}
                            placeholder="Ask Mona..."
                            autoComplete="off"
                        />
                        <button type="submit" disabled={!draft.trim() || isSending} aria-label="Send message">
                            Send
                        </button>
                    </form>
                </section>
            )}

            <button
                className={`mona-launcher ${isOpen ? 'mona-launcher-open' : ''}`}
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={isOpen ? 'Close Mona chat' : 'Open Mona chat'}
                aria-expanded={isOpen}
            >
                <span className="mona-launcher-face" aria-hidden="true">
                    <span>M</span>
                </span>
                {!isOpen && <span className="mona-launcher-label">Mona</span>}
            </button>
        </div>
    );
};

export default MonaChat;
