export interface ChatSession {
  id: number;
  userId: number;
  title: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatSessionCreationAttributes {
  userId: number;
  title: string;
}
