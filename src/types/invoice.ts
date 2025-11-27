export interface Invoice {
  id: number; // ID is required
  customerName: string;
  amount: number;
  status: "pending" | "overdue" | "paid";
  date: string; // ISO string or formatted date
}
