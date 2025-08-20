import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { OfficialLogo } from '../components/OfficialLogo';
import { MOCK_CHAT_MESSAGES, getCurrentUser, addChatMessage } from '../data/mockChatData.ts';

interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  content: string;
  timestamp: string;
  type: 'text';
}

const MOCK_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-001',
    userId: 'user-001',
    username: '15847392',
    content: 'Did anyone see the PM\'s latest announcement about housing policy?',
    timestamp: '2025-01-15T10:30:00Z',
    type: 'text'
  },
  {
    id: 'msg-002',
    userId: 'user-002',
    username: '8294756',
    content: 'Yes! Finally some action on rental reforms. About time our representatives listened to voters.',
    timestamp: '2025-01-15T10:32:00Z',
    type: 'text'
  },
  {
    id: 'msg-003',
    userId: 'user-003',
    username: '23847561',
    content: 'I\'m skeptical. We\'ve heard promises before. Let\'s see if they actually follow through this time.',
    timestamp: '2025-01-15T10:35:00Z',
    type: 'text'
  }
];

export const ChvaderLiveChatScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_MESSAGES);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentUserId = 'user-001';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: `msg-${Date.now()}`,
      userId: currentUserId,
      username: '15847392',
      content: newMessage.trim(),
      timestamp: new Date().toISOString(),
      type: 'text'
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-AU', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: colors.background,
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{ 
        backgroundColor: colors.black, 
        padding: '20px', 
        textAlign: 'center' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '8px' }}>
          <div style={{ marginRight: '8px' }}>
            <OfficialLogo size="small" color="white" />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: colors.text.white, margin: 0 }}>
            On Notice
          </h1>
        </div>
        <p style={{ fontSize: '12px', color: colors.text.white, opacity: 0.8, margin: 0 }}>
          Live Chvader Discussion
        </p>
      </div>

      {/* Chat Messages Area */}
      <div style={{ 
        flex: 1, 
        padding: '16px', 
        paddingBottom: '160px',
        overflow: 'auto'
      }}>
        <div style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.05)', 
          borderRadius: '12px', 
          padding: '16px',
          marginBottom: '16px'
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 8px 0' }}>
            🗨️ Live Main Chat
          </h2>
          <p style={{ fontSize: '12px', color: colors.text.secondary, margin: 0 }}>
            Join the conversation with fellow Australians about politics and transparency
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {messages.map(message => (
            <div
              key={message.id}
              style={{
                backgroundColor: message.userId === currentUserId ? 'rgba(0, 206, 209, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                padding: '12px',
                marginLeft: message.userId === currentUserId ? '20px' : '0',
                marginRight: message.userId === currentUserId ? '0' : '20px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ 
                  fontSize: '10px', 
                  color: colors.text.light,
                  fontFamily: 'monospace'
                }}>
                  #{message.username}
                </span>
                <span style={{ fontSize: '10px', color: colors.text.light }}>
                  {formatTime(message.timestamp)}
                </span>
              </div>
              <p style={{ 
                fontSize: '14px', 
                color: colors.text.primary, 
                margin: 0, 
                lineHeight: '20px',
                fontWeight: '500'
              }}>
                {message.content}
              </p>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div style={{
        position: 'fixed',
        bottom: '80px',
        left: '0',
        right: '0',
        backgroundColor: colors.surface,
        borderTop: `1px solid ${colors.grey.light}`,
        padding: '12px 16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            style={{
              flex: 1,
              padding: '12px',
              border: `1px solid ${colors.grey.light}`,
              borderRadius: '20px',
              fontSize: '14px',
              backgroundColor: colors.background,
              color: colors.text.primary,
              outline: 'none'
            }}
          />
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            style={{
              backgroundColor: newMessage.trim() ? colors.primary : colors.grey.medium,
              color: colors.text.white,
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              cursor: newMessage.trim() ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px'
            }}
          >
            ➤
          </button>
          <button
            onClick={() => navigate('/home')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              padding: '8px',
              color: colors.text.secondary
            }}
          >
            <div style={{ fontSize: '20px', marginBottom: '2px' }}>🏠</div>
            <span style={{ fontSize: '10px', fontWeight: '500' }}>Home</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: 'fixed',
        bottom: '0',
        left: '0',
        right: '0',
        backgroundColor: colors.surface,
        borderTop: `1px solid ${colors.grey.light}`,
        padding: '8px 0',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center'
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            textAlign: 'center',
            padding: '8px',
            color: colors.text.secondary
          }}
        >
          <div style={{ fontSize: '20px', marginBottom: '2px' }}>🏠</div>
          <span style={{ fontSize: '10px', fontWeight: '500' }}>Home</span>
        </button>

        <button
          onClick={() => navigate('/members/House%20of%20Representatives')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            textAlign: 'center',
            padding: '8px',
            color: colors.text.secondary
          }}
        >
          <div style={{ fontSize: '20px', marginBottom: '2px' }}>🏛️</div>
          <span style={{ fontSize: '10px', fontWeight: '500' }}>House</span>
        </button>

        <button
          onClick={() => navigate('/proximity-map')}
          style={{
            background: `linear-gradient(145deg, ${colors.primary}, #0891B2)`,
            border: 'none',
            borderRadius: '50%',
            width: '56px',
            height: '56px',
            cursor: 'pointer',
            textAlign: 'center',
            color: colors.text.white,
            boxShadow: '0 4px 12px rgba(0, 206, 209, 0.3)',
            transform: 'translateY(-8px)'
          }}
        >
          <div style={{ fontSize: '24px', marginBottom: '2px' }}>📍</div>
          <span style={{ fontSize: '8px', fontWeight: '600' }}>Activities</span>
        </button>

        <button
          onClick={() => navigate('/judges')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            textAlign: 'center',
            padding: '8px',
            color: colors.text.secondary
          }}
        >
          <div style={{ fontSize: '20px', marginBottom: '2px' }}>⚖️</div>
          <span style={{ fontSize: '10px', fontWeight: '500' }}>Judges</span>
        </button>

        <button
          onClick={() => navigate('/admin')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            textAlign: 'center',
            padding: '8px',
            color: colors.text.secondary
          }}
        >
          <div style={{ fontSize: '20px', marginBottom: '2px' }}>🔧</div>
          <span style={{ fontSize: '10px', fontWeight: '500' }}>Admin</span>
        </button>
      </div>
    </div>
  );
};