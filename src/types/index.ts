export interface User {
  id: string;
  email: string;
  password?: string;
  anonymousId: string;
  gender?: string;
  ageRange?: string;
  createdAt: Date;
}

export interface Trouble {
  id: string;
  userId: string;
  content: string;
  tags: string[];
  status: 'pending' | 'recording' | 'completed';
  createdAt: Date;
  isPrivate: boolean;
}

export interface Blessing {
  id: string;
  fromUserId: string;
  toUserId: string;
  troubleId: string;
  type: 'text' | 'audio';
  content: string;
  audioUrl?: string;
  audioDuration?: number;
  status: 'sent' | 'received' | 'thanked';
  createdAt: Date;
}

export interface DailyMatch {
  id: string;
  userId: string;
  matchedUserId: string;
  date: Date;
  status: 'active' | 'completed';
  troubleShared: boolean;
  blessingSent: boolean;
}

export interface AudioRecording {
  id: string;
  url: string;
  duration: number;
  type: 'blessing' | 'thanks';
  createdAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'daily_match' | 'blessing_received' | 'thanks_received' | 'reminder';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}
