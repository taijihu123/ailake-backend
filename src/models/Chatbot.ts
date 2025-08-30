export interface Chatbot {
  id: number;
  name: string;
  description: string;
  avatarUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatbotCreationAttributes {
  name: string;
  description: string;
  avatarUrl: string;
}
