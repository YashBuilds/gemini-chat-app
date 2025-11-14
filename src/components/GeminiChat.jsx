import React, { useState } from 'react';
import './GeminiChat.css';

const GeminiChat = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      // Updated Gemini API fetch
      const response = await fetch(
        'https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generate',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.REACT_APP_GEMINI_API_KEY}`
          },
          body: JSON.stringify({
            prompt: { text: userMessage },
            maxOutputTokens: 500,
          }),
        }
      );

      const data = await response.json();

      // Extract assistant message from Gemini response
      const assistantMessage =
        data?.candidates?.[0]?.content || "Sorry, I couldn't get a response.";

      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: 'Sorry, there was an error processing your request.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <h2 className="chat-title">AI Chat Assistant</h2>
      
      <div className="chat-messages">
        {messages.length === 0 ? (
          <p className="chat-empty">Start a conversation...</p>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`chat-message ${msg.role === 'user' ? 'chat-message-user' : 'chat-message-assistant'}`}
            >
              <p className="chat-message-label">
                {msg.role === 'user' ? 'You' : 'Assistant'}
              </p>
              <p className="chat-message-content">{msg.content}</p>
            </div>
          ))
        )}
        {loading && (
          <div className="chat-loading">
            <div className="spinner"></div>
          </div>
        )}
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type your message..."
          className="chat-input"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="chat-button"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default GeminiChat;
