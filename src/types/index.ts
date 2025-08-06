// Common types for the application
export interface User {
  id: string;
  name: string;
  email: string;
}

// Email related types
export interface Email {
  id: string;
  sender: {
    name: string;
    email: string;
    avatar?: string;
  };
  subject: string;
  preview: string;
  timestamp: string;
  isRead: boolean;
  isImportant: boolean;
  hasAttachment: boolean;
  category: 'urgent' | 'work' | 'meeting' | 'system' | 'activity' | 'design';
  account: 'gmail' | 'outlook';
}

export interface EmailAccount {
  id: string;
  name: string;
  email: string;
  provider: 'gmail' | 'outlook';
  unreadCount: number;
}

export interface AIInsight {
  type: 'urgent' | 'work' | 'processed';
  title: string;
  count: number;
  color: string;
}

export type FilterType = 'all' | 'unread' | 'important' | 'attachments';
export type SortType = 'time' | 'sender' | 'subject';