import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import styles from './ChatPopup.module.css';

const initialMessages = [
  { role: 'assistant', text: "Hi, I'm your HR assistant. Ask me about leave, payroll, or policies." },
];

type ChatMessage = {
  role: 'user' | 'assistant';
  text: string;
};

export default function ChatPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState('');
  const anchorRef = useRef<HTMLDivElement | null>(null);

  const canSend = input.trim().length > 0;

  const history = useMemo(
    () => messages.map((message) => ({ role: message.role, content: message.text })),
    [messages]
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  async function handleSend() {
    if (!canSend) return;
    const messageText = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: messageText }]);
    setIsTyping(true);
    setError('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText, history }),
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (err) {
      setError('Unable to connect to HR assistant.');
      setMessages((prev) => [...prev, { role: 'assistant', text: 'I could not reach the HR assistant right now. Please try again later.' }]);
    } finally {
      setIsTyping(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleSend();
  }

  return (
    <div className={styles.popupWrapper} ref={anchorRef}>
      <button className={styles.launcher} onClick={() => setIsOpen(true)}>
        Ask HR
      </button>

      {isOpen && (
        <div className={styles.chatWindow}>
          <div className={styles.header}>
            <div>HR Assistant</div>
            <button className={styles.closeButton} onClick={() => setIsOpen(false)}>
              ×
            </button>
          </div>

          <div className={styles.messages}>
            {messages.map((message, index) => (
              <div
                key={index}
                className={
                  message.role === 'assistant'
                    ? `${styles.message} ${styles.assistant}`
                    : `${styles.message} ${styles.user}`
                }
              >
                {message.text}
              </div>
            ))}
            {isTyping && <div className={`${styles.message} ${styles.typing}`}>HR assistant is typing…</div>}
          </div>

          <form className={styles.inputRow} onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your question..."
              aria-label="Ask HR"
            />
            <button type="submit" disabled={!canSend}>
              Send
            </button>
          </form>

          {error && <div className={styles.error}>{error}</div>}
        </div>
      )}
    </div>
  );
}
