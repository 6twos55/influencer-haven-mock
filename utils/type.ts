export interface ValidationErrors {
  email?: string;
  password?: string;
  firstname?: string;
  lastname?: string;
  username?: string;
  otpInput?: string;

  category?: string;
  price?: string;
  description?: string;
}

export type CoinOption = {
  value: string;
  labelText: string;
  label: React.JSX.Element;
};
export interface PaymentData {
  price_amount: number;
  pay_address: string;
  pay_amount: number;
  network: string;
}
