export interface ParliamentMember {
  id: string;
  name: string;
  party: string;
  electorate: string;
  chamber: 'House of Representatives' | 'Senate';
  state: string;
  email?: string;
  phone?: string;
  website?: string;
}

export interface Judge {
  id: string;
  name: string;
  court: string;
  appointedDate: string;
  appointedBy: string;
  previousRole?: string;
}

export interface ArchiveDocument {
  id: string;
  title: string;
  type: 'hansard' | 'bill' | 'report' | 'speech' | 'committee';
  date: string;
  summary: string;
  content: string;
  tags: string[];
}

export interface ArchiveCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  icon: string;
  documents: ArchiveDocument[];
}

export interface Meme {
  id: string;
  imageUrl: string;
  caption: string;
  uploadedAt: string;
  uploader?: string; // Optional - if not provided, shows as "Anonymous"
}

export interface UserProfile {
  id: string;
  nickname: string;
  username: string; // Random number between 0-27999999
  email: string;
  suburb: string;
  introduction: string; // Max 250 characters
  profilePictures: string[]; // Up to 5 URLs
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string; // The random number username
  content: string;
  timestamp: string;
  type: 'text' | 'media'; // For future chat rooms with media
}

export interface ChatRoom {
  id: string;
  name: string;
  description: string;
  allowMedia: boolean;
  createdAt: string;
}