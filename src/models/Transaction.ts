export interface Transaction {
  id: number;
  type: 'Sent' | 'Bought' | 'Received';
  symbol: string;
  date: string;
  amount: string;
  value: string;
  isPositive: boolean;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionCreationAttributes {
  type: 'Sent' | 'Bought' | 'Received';
  symbol: string;
  date: string;
  amount: string;
  value: string;
  isPositive: boolean;
  userId: number;
}
