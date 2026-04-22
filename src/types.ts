export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface MeetingReport {
  summary: string;
  positive: string;
  constructive: string;
}
