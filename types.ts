
export enum LeadStatus {
  NEW = 'New Lead',
  WEBSITE_GENERATED = 'Website Created',
  EMAIL_SENT = 'Email Sent',
  FOLLOW_UP = 'Follow Up'
}

export type SiteTheme = 'Modern' | 'Minimalist' | 'Bold' | 'Elegant';
export type SiteTone = 'Professional' | 'Friendly' | 'Urgent' | 'Luxurious';

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface Lead {
  id: string;
  airtableId?: string;
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  website: string;
  industry: string;
  location: string;
  city: string;
  state: string;
  status: LeadStatus;
  generatedHtml?: string;
  outreachEmail?: string;
  dateAdded: string;
  emailSentDate?: string;
  theme?: SiteTheme;
  primaryColor?: string;
  sources?: GroundingSource[];
}

export interface WorkflowConfig {
  industry: string;
  location: string;
  leadLimit: number;
  theme: SiteTheme;
  customTemplate?: string;
  stripeLink?: string;
}

export interface RefinementOptions {
  tone: SiteTone;
  primaryColor: string;
  customInstructions?: string;
}
