import type { Invoice } from "../types/invoice";

const API_URL = "http://localhost:4000/invoices";

// Get all invoices
export async function getInvoices(): Promise<Invoice[]> {
  const res = await fetch(API_URL);
  return res.json();
}

// Add a new invoice
export async function addInvoice(data: Omit<Invoice, "id">): Promise<Invoice> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

// Update existing invoice
export async function updateInvoice(id: number, data: Omit<Invoice, "id">): Promise<Invoice> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

// Delete invoice
export async function deleteInvoice(id: number): Promise<void> {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
}
