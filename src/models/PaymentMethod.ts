export interface PaymentMethod {
  id: number;
  userId: number;
  type: 'credit_card' | 'debit_card' | 'bank_account' | 'paypal' | 'crypto_wallet';
  details: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentMethodCreationAttributes {
  userId: number;
  type: 'credit_card' | 'debit_card' | 'bank_account' | 'paypal' | 'crypto_wallet';
  details: string;
  isDefault: boolean;
}
