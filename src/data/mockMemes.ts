export interface PoliticalMeme {
  id: string;
  caption: string;
  imageUrl: string;
  uploader?: string;
  uploadedAt: string;
  category: string;
}

export const MOCK_MEMES: PoliticalMeme[] = [
  {
    id: '1',
    caption: 'When politicians promise to fix everything in their first 100 days',
    imageUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    uploader: 'AussieMemer',
    uploadedAt: '2024-01-15T10:30:00Z',
    category: 'promises'
  },
  {
    id: '2',
    caption: 'Parliament during question time vs Parliament during budget discussions',
    imageUrl: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
    uploader: 'CanberraWatcher',
    uploadedAt: '2024-01-14T15:45:00Z',
    category: 'parliament'
  },
  {
    id: '3',
    caption: 'Me trying to understand the latest policy announcement',
    imageUrl: 'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=400',
    uploader: 'ConfusedVoter',
    uploadedAt: '2024-01-13T09:20:00Z',
    category: 'policy'
  },
  {
    id: '4',
    caption: 'When your local MP actually responds to your email',
    imageUrl: 'https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=400',
    uploader: 'SurprisedCitizen',
    uploadedAt: '2024-01-12T14:10:00Z',
    category: 'representation'
  },
  {
    id: '5',
    caption: 'Election promises vs Reality after 6 months',
    imageUrl: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400',
    uploader: 'RealistVoter',
    uploadedAt: '2024-01-11T11:55:00Z',
    category: 'elections'
  },
  {
    id: '6',
    caption: 'Media coverage of minor issues vs major policy changes',
    imageUrl: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400',
    uploader: 'MediaCritic',
    uploadedAt: '2024-01-10T16:30:00Z',
    category: 'media'
  }
];