export interface UserActivity {
  id: number;
  userId: number;
  activityType: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserActivityCreationAttributes {
  userId: number;
  activityType: string;
  description: string;
}
