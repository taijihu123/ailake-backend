export interface KnowledgeEntry {
  id: number;
  knowledgeBaseId: number;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface KnowledgeEntryCreationAttributes {
  knowledgeBaseId: number;
  title: string;
  content: string;
}
