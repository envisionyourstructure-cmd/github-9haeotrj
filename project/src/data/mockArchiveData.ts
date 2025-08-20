import { ArchiveItem } from '../types';

// Mock archive data - in production, this would come from Supabase Storage
export const MOCK_ARCHIVE_DATA: ArchiveItem[] = [
  // Home Addresses
  {
    id: 'arch-001',
    memberId: '1',
    memberName: 'Anthony Albanese',
    memberType: 'member',
    categoryKey: 'homeAddress',
    categoryTitle: 'Home Addresses',
    fileType: 'image',
    fileUrl: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
    fileName: 'albanese_home_marrickville.jpg',
    description: 'Prime Minister\'s residence in Marrickville',
    uploadedAt: '2025-01-15T10:30:00Z',
    verifiedAt: '2025-01-15T14:20:00Z'
  },
  {
    id: 'arch-002',
    memberId: '2',
    memberName: 'Peter Dutton',
    memberType: 'member',
    categoryKey: 'homeAddress',
    categoryTitle: 'Home Addresses',
    fileType: 'image',
    fileUrl: 'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
    fileName: 'dutton_home_dickson.jpg',
    description: 'Opposition Leader\'s family home',
    uploadedAt: '2025-01-14T16:45:00Z',
    verifiedAt: '2025-01-14T18:30:00Z'
  },

  // Investment Properties
  {
    id: 'arch-003',
    memberId: '1',
    memberName: 'Anthony Albanese',
    memberType: 'member',
    categoryKey: 'investmentProperties',
    categoryTitle: 'Investment Properties',
    fileType: 'pdf',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileName: 'albanese_property_portfolio.pdf',
    description: 'Property investment documentation',
    uploadedAt: '2025-01-13T09:15:00Z',
    verifiedAt: '2025-01-13T11:45:00Z'
  },
  {
    id: 'arch-004',
    memberId: '21',
    memberName: 'Jim Chalmers',
    memberType: 'member',
    categoryKey: 'investmentProperties',
    categoryTitle: 'Investment Properties',
    fileType: 'image',
    fileUrl: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
    fileName: 'chalmers_investment_brisbane.jpg',
    description: 'Treasurer\'s Brisbane investment property',
    uploadedAt: '2025-01-12T14:20:00Z',
    verifiedAt: '2025-01-12T16:10:00Z'
  },

  // Business Ventures
  {
    id: 'arch-005',
    memberId: '13',
    memberName: 'Angus Taylor',
    memberType: 'member',
    categoryKey: 'businessVentures',
    categoryTitle: 'Business Ventures',
    fileType: 'pdf',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileName: 'taylor_business_interests.pdf',
    description: 'Shadow Treasurer\'s business portfolio',
    uploadedAt: '2025-01-11T13:30:00Z',
    verifiedAt: '2025-01-11T15:45:00Z'
  },

  // Local Hangouts
  {
    id: 'arch-006',
    memberId: '1',
    memberName: 'Anthony Albanese',
    memberType: 'member',
    categoryKey: 'localHangouts',
    categoryTitle: 'Local Hangouts',
    fileType: 'video',
    fileUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    fileName: 'albanese_local_cafe.mp4',
    description: 'PM at his regular coffee spot',
    uploadedAt: '2025-01-10T08:45:00Z',
    verifiedAt: '2025-01-10T12:30:00Z'
  },
  {
    id: 'arch-007',
    memberId: '5',
    memberName: 'Adam Bandt',
    memberType: 'member',
    categoryKey: 'localHangouts',
    categoryTitle: 'Local Hangouts',
    fileType: 'image',
    fileUrl: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800',
    fileName: 'bandt_melbourne_restaurant.jpg',
    description: 'Greens leader at local Melbourne restaurant',
    uploadedAt: '2025-01-09T19:20:00Z',
    verifiedAt: '2025-01-09T21:15:00Z'
  },

  // Holiday Spots
  {
    id: 'arch-008',
    memberId: '14',
    memberName: 'Scott Morrison',
    memberType: 'member',
    categoryKey: 'holidaySpots',
    categoryTitle: 'Holiday Favourites',
    fileType: 'image',
    fileUrl: 'https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&w=800',
    fileName: 'morrison_hawaii_vacation.jpg',
    description: 'Former PM\'s Hawaii holiday location',
    uploadedAt: '2025-01-08T15:10:00Z',
    verifiedAt: '2025-01-08T17:25:00Z'
  },

  // Family Addresses
  {
    id: 'arch-009',
    memberId: '2',
    memberName: 'Peter Dutton',
    memberType: 'member',
    categoryKey: 'familyAddresses',
    categoryTitle: 'Addresses of the Family',
    fileType: 'image',
    fileUrl: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    fileName: 'dutton_family_property.jpg',
    description: 'Family member\'s residence',
    uploadedAt: '2025-01-07T11:30:00Z',
    verifiedAt: '2025-01-07T13:45:00Z'
  },

  // School Addresses
  {
    id: 'arch-010',
    memberId: '16',
    memberName: 'Bill Shorten',
    memberType: 'member',
    categoryKey: 'schoolAddresses',
    categoryTitle: 'Schools, Clubs, Organisations Attended',
    fileType: 'image',
    fileUrl: 'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=800',
    fileName: 'shorten_university_melbourne.jpg',
    description: 'University of Melbourne campus',
    uploadedAt: '2025-01-06T14:15:00Z',
    verifiedAt: '2025-01-06T16:30:00Z'
  },

  // Business Addresses
  {
    id: 'arch-011',
    memberId: '21',
    memberName: 'Jim Chalmers',
    memberType: 'member',
    categoryKey: 'businessAddresses',
    categoryTitle: 'Business Addresses',
    fileType: 'pdf',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileName: 'chalmers_consulting_office.pdf',
    description: 'Former consulting business office lease',
    uploadedAt: '2025-01-05T10:20:00Z',
    verifiedAt: '2025-01-05T12:40:00Z'
  },

  // Future Ventures
  {
    id: 'arch-012',
    memberId: '13',
    memberName: 'Angus Taylor',
    memberType: 'member',
    categoryKey: 'futureVentures',
    categoryTitle: 'Future Business Ventures',
    fileType: 'video',
    fileUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    fileName: 'taylor_energy_project.mp4',
    description: 'Planned energy sector investment',
    uploadedAt: '2025-01-04T16:45:00Z',
    verifiedAt: '2025-01-04T18:20:00Z'
  },

  // Judges - High Court
  {
    id: 'arch-013',
    judgeId: 'hc-1',
    memberName: 'Susan Kiefel',
    memberType: 'judge',
    categoryKey: 'homeAddress',
    categoryTitle: 'Home Addresses',
    fileType: 'image',
    fileUrl: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
    fileName: 'kiefel_residence_brisbane.jpg',
    description: 'Chief Justice residence',
    uploadedAt: '2025-01-03T09:30:00Z',
    verifiedAt: '2025-01-03T11:15:00Z'
  },
  {
    id: 'arch-014',
    judgeId: 'hc-2',
    memberName: 'Patrick Keane',
    memberType: 'judge',
    categoryKey: 'investmentProperties',
    categoryTitle: 'Investment Properties',
    fileType: 'pdf',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileName: 'keane_property_investments.pdf',
    description: 'High Court Justice property portfolio',
    uploadedAt: '2025-01-02T14:20:00Z',
    verifiedAt: '2025-01-02T16:45:00Z'
  },

  // Other Information
  {
    id: 'arch-015',
    memberId: '1',
    memberName: 'Anthony Albanese',
    memberType: 'member',
    categoryKey: 'other',
    categoryTitle: 'Other Information',
    fileType: 'image',
    fileUrl: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
    fileName: 'albanese_personal_vehicle.jpg',
    description: 'PM\'s personal vehicle registration',
    uploadedAt: '2025-01-01T12:00:00Z',
    verifiedAt: '2025-01-01T14:30:00Z'
  }
];

// Helper function to get archive items by category
export const getArchiveItemsByCategory = (categoryKey: string): ArchiveItem[] => {
  return MOCK_ARCHIVE_DATA.filter(item => item.categoryKey === categoryKey);
};

// Helper function to get archive items by member/judge
export const getArchiveItemsByMember = (memberId: string, memberType: 'member' | 'judge'): ArchiveItem[] => {
  if (memberType === 'member') {
    return MOCK_ARCHIVE_DATA.filter(item => item.memberId === memberId);
  } else {
    return MOCK_ARCHIVE_DATA.filter(item => item.judgeId === memberId);
  }
};

// Helper function to get total archive count
export const getTotalArchiveCount = (): number => {
  return MOCK_ARCHIVE_DATA.length;
};

// Helper function to get archive count by category
export const getArchiveCountByCategory = (categoryKey: string): number => {
  return getArchiveItemsByCategory(categoryKey).length;
};