export interface UserSession {
  id: number;
  userId: number;
  token: string;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSessionCreationAttributes {
  userId: number;
  token: string;
  expiresAt: Date;
}
