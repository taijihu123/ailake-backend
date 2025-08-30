export interface UserPreferences {
  id: number;
  userId: number;
  theme: 'light' | 'dark';
  language: string;
  notificationsEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferencesCreationAttributes {
  userId: number;
  theme: 'light' | 'dark';
  language: string;
  notificationsEnabled: boolean;
}
