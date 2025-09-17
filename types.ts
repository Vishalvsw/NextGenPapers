export enum UserRole {
  AUTHOR = 'author',
  REVIEWER = 'reviewer',
  PUBLISHER = 'publisher',
  ADMIN = 'admin',
}

export enum PaperStatus {
  PENDING = 'Pending',
  UNDER_REVIEW = 'Under Review',
  REVISION_REQUESTED = 'Revision Requested',
  ACCEPTED = 'Accepted',
  REJECTED = 'Rejected',
  PUBLISHED = 'Published',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface Paper {
  id: string;
  title: string;
  abstract: string;
  authorId: string;
  authorName: string;
  submittedAt: string; // ISO date string
  status: PaperStatus;
  keywords: string[];
  reviewerIds: string[];
  doi?: string;
  revisedAt?: string; // ISO date string
}

export interface Payment {
    id: string;
    userId: string;
    paperId: string;
    paperTitle?: string;
    amount: number;
    currency: string;
    paidAt: string; // ISO date string
    transactionId: string;
    status: 'Completed' | 'Failed';
}

export interface Review {
    paperId: string;
    reviewerId: string;
    decision: 'Accept' | 'Reject' | 'Request Revision';
    remarks: string;
}