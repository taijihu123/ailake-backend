export interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationCreationAttributes {
  userId: number;
  title: string;
  message: string;
  isRead: boolean;
}
