export interface DigitalWallet {
  id: number;
  userId: number;
  totalValue: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface DigitalWalletCreationAttributes {
  userId: number;
  totalValue: number;
}
