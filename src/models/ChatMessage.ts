export interface ChatMessage {
  id: number;
  sessionId: number;
  content: string;
  sender: 'user' | 'ai';
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessageCreationAttributes {
  sessionId: number;
  content: string;
  sender: 'user' | 'ai';
}
