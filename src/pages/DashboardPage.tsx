import Dashboard from "../components/Dashboard";
import type { Invoice } from "../types/invoice";

interface DashboardPageProps {
  invoices: Invoice[];
}

export default function DashboardPage({ invoices }: DashboardPageProps) {
  return <Dashboard invoices={invoices} />;
}
