import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AddInvoicePage from "./pages/AddInvoicePage";
import InvoiceListPage from "./pages/InvoiceListPage";
import DashboardPage from "./pages/DashboardPage";
import type { Invoice } from "./types/invoice";
import { getInvoices } from "./api/invoiceApi";

export default function App() {
  // Current active page
  const [activePage, setActivePage] = useState<"dashboard" | "add" | "list">("dashboard");

  // Shared invoices state
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  // Fetch invoices from backend on mount
  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const data = await getInvoices();
        setInvoices(data);
      } catch (err) {
        console.error("Failed to fetch invoices:", err);
      }
    };

    void fetchInvoices();
  }, []);

  return (
    <div>
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <div className="container mt-4">
        {activePage === "dashboard" && <DashboardPage invoices={invoices} />}
        {activePage === "add" && <AddInvoicePage onAdd={inv => setInvoices(prev => [...prev, inv])} />}
        {activePage === "list" && <InvoiceListPage invoices={invoices} setInvoices={setInvoices} />}
      </div>
    </div>
  );
}
