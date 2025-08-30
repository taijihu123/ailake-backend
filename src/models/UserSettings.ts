export interface UserSettings {
  id: number;
  userId: number;
  theme: 'light' | 'dark';
  language: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSettingsCreationAttributes {
  userId: number;
  theme: 'light' | 'dark';
  language: string;
  timezone: string;
}
