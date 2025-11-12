export enum UserRole {
  ADMIN = 'Admin',
  INDIVIDUAL = 'Individual',
  NGO = 'NGO',
  DONOR = 'Donor',
}

export enum CampaignCategory {
  TECHNOLOGY = 'Technology',
  HEALTH = 'Health',
  EDUCATION = 'Education',
  ART = 'Art',
  COMMUNITY = 'Community',
  ENVIRONMENT = 'Environment',
}

export enum CampaignStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  REJECTED = 'Rejected',
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  story: string;
  goalAmount: number;
  currentAmount: number;
  creatorName: string;
  creatorType: UserRole.INDIVIDUAL | UserRole.NGO;
  endDate: string;
  imageUrl: string;
  category: CampaignCategory;
  verified: boolean;
  status: CampaignStatus;
}

export interface Donation {
  id: string;
  campaignId: string;
  donorName: string;
  amount: number;
  date: string;
  comment?: string;
}

export interface DashboardStats {
  totalRaised: number;
  totalCampaigns: number;
  totalDonors: number;
  activeCampaigns: number;
}

export interface DonationsOverTimeData {
  date: string;
  amount: number;
}

export interface CampaignCategoriesData {
  name: CampaignCategory;
  value: number;
}

export type Page = 'home' | 'campaignDetail' | 'dashboard' | 'createCampaign' | 'campaigns';

export enum UserStatus {
  ACTIVE = 'Active',
  SUSPENDED = 'Suspended',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
}

export interface GroundingChunk {
  web: {
    uri: string;
    title: string;
  };
}