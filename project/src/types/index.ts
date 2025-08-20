export interface ParliamentMember {
  id: string;
  name: string;
  party: string;
  electorate: string;
  house: 'House of Representatives' | 'Senate';
  state: string;
  photoUrl?: string;
  position?: string;
  email?: string;
  phone?: string;
}

export interface MemberDetails {
  homeAddress?: string;
  investmentProperties?: string[];
  businessVentures?: string[];
  localHangouts?: string[];
  holidaySpots?: string[];
  familyNames?: string[];
  familyAddresses?: string[];
  clubsOrganisations?: string[];
  businessAddresses?: string[];
  futureVentures?: string[];
  other?: string[];
}

export interface InformationCategory {
  key: keyof MemberDetails;
  title: string;
  description: string;
}

export interface Judge {
  id: string;
  name: string;
  court: string;
  position: string;
  state: string;
  appointedBy?: string;
  appointedDate?: string;
  previousRole?: string;
  email?: string;
  phone?: string;
}

export interface JudgeDetails {
  homeAddress?: string;
  investmentProperties?: string[];
  businessVentures?: string[];
  localHangouts?: string[];
  holidaySpots?: string[];
  familyNames?: string[];
  familyAddresses?: string[];
  clubsOrganisations?: string[];
  businessAddresses?: string[];
  futureVentures?: string[];
  other?: string[];
}

export interface ArchiveItem {
  id: string;
  memberId?: string;
  judgeId?: string;
  memberName: string;
  memberType: 'member' | 'judge';
  categoryKey: keyof (MemberDetails | JudgeDetails);
  categoryTitle: string;
  fileType: 'image' | 'pdf' | 'video';
  fileUrl: string;
  fileName: string;
  description?: string;
  uploadedAt: string;
  verifiedAt?: string;
}

export interface Meme {
  id: string;
  imageUrl: string;
  caption: string;
  uploadedAt: string;
  uploader?: string; // Optional - if not provided, shows as "Anonymous"
}