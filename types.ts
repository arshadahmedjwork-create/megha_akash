
export enum Institution {
  SJCBA = 'SJCBA',
  SJPUC = 'SJPUC',
  SJIT = 'SJIT',
  Other = 'Other',
}

export enum ReviewStatus {
  Pending = 'pending',
  Approved = 'approved',
  Flagged = 'flagged',
}

export interface AlumniSubmission {
  id: string;
  createdAt: string;
  fullName: string;
  institution: Institution;
  batchYear: number;
  rollNumber: string;
  dateOfBirth: string;
  email: string;
  phone?: string;
  messageText?: string;
  audioFileUrl?: string;
  // audioFileUrl is already defined above
  imageFileUrls?: string[];
  designation?: string;
  workPlace?: string;
  country?: string;
  region?: string;
  instagram?: string;
  consentGiven: boolean;
  reviewStatus: ReviewStatus;
  adminNotes?: string;
}

export interface SiteContent {
  id: string;
  key: string;
  value: string;
  type: 'text' | 'image' | 'link';
}

export interface GalleryItem {
  id: string;
  image_url: string;
  caption?: string;
  sort_order: number;
  is_visible: boolean;
}
