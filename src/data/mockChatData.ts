import { ChatMessage, UserProfile } from '../types';

// Mock user profiles for demonstration
export const MOCK_USERS: UserProfile[] = [
  {
    id: 'user-001',
    nickname: 'AussieDemocrat',
    username: '15847392',
    email: 'user1@example.com',
    suburb: 'Marrickville',
    introduction: 'Passionate about Australian politics and transparency. Love keeping our pollies accountable!',
    profilePictures: ['https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400'],
    createdAt: '2025-01-10T08:30:00Z'
  },
  {
    id: 'user-002',
    nickname: 'TransparencyWatcher',
    username: '8294756',
    email: 'user2@example.com',
    suburb: 'Toorak',
    introduction: 'Former journalist now citizen advocate. Believe in the power of informed democracy.',
    profilePictures: ['https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'],
    createdAt: '2025-01-09T14:20:00Z'
  },
  {
    id: 'user-003',
    nickname: 'PoliticalObserver',
    username: '23847561',
    email: 'user3@example.com',
    suburb: 'Surfers Paradise',
    introduction: 'Retired teacher who loves following politics. Keeping an eye on our representatives!',
    profilePictures: ['https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400'],
    createdAt: '2025-01-08T16:45:00Z'
  }
];

// Mock chat messages for the live main chat
export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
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
  },
  {
    id: 'msg-004',
    userId: 'user-001',
    username: '15847392',
    content: 'That\'s why we need platforms like this. Keep them accountable for their promises!',
    timestamp: '2025-01-15T10:37:00Z',
    type: 'text'
  },
  {
    id: 'msg-005',
    userId: 'user-002',
    username: '8294756',
    content: 'Exactly. Transparency is key. Has anyone submitted tips about their local MPs recently?',
    timestamp: '2025-01-15T10:40:00Z',
    type: 'text'
  },
  {
    id: 'msg-006',
    userId: 'user-003',
    username: '23847561',
    content: 'I saw my local member at the shopping center yesterday. Very different from their public persona.',
    timestamp: '2025-01-15T10:42:00Z',
    type: 'text'
  },
  {
    id: 'msg-007',
    userId: 'user-001',
    username: '15847392',
    content: 'The judges section is really eye-opening too. Never realized how many appointments were made by the same PMs.',
    timestamp: '2025-01-15T10:45:00Z',
    type: 'text'
  },
  {
    id: 'msg-008',
    userId: 'user-002',
    username: '8294756',
    content: 'Good point. The judicial appointments really show the long-term impact of political decisions.',
    timestamp: '2025-01-15T10:47:00Z',
    type: 'text'
  }
];

// Get current user (mock - in real app this would come from authentication)
export const getCurrentUser = (): UserProfile => {
  return MOCK_USERS[0]; // For demo purposes
};

// Add new message to chat (mock - in real app this would save to database)
export const addChatMessage = (content: string): ChatMessage => {
  const currentUser = getCurrentUser();
  const newMessage: ChatMessage = {
    id: `msg-${Date.now()}`,
    userId: currentUser.id,
    username: currentUser.username,
    content: content.trim(),
    timestamp: new Date().toISOString(),
    type: 'text'
  };
  
  // In real app, this would save to database
  MOCK_CHAT_MESSAGES.push(newMessage);
  
  return newMessage;
};