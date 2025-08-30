export interface Cryptocurrency {
  id: number;
  name: string;
  symbol: string;
  amount: string;
  value: string;
  color: string;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CryptocurrencyCreationAttributes {
  name: string;
  symbol: string;
  amount: string;
  value: string;
  color: string;
  userId: number;
}
