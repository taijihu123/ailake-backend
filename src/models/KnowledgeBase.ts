export interface KnowledgeBase {
  id: number;
  title: string;
  description: string;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface KnowledgeBaseCreationAttributes {
  title: string;
  description: string;
  userId: number;
}
