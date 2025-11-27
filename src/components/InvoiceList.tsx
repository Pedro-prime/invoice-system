import type { Invoice } from "../types/invoice";
import { generateInvoicePDF } from "../utils/pdfGenerator";

interface Props {
  invoices: Invoice[];
  onEdit: (invoice: Invoice) => void;
  onDelete: (id: number) => void;
}

export default function InvoiceList({ invoices, onEdit, onDelete }: Props) {
  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>ID</th>
          <th>Customer</th>
          <th>Amount</th>
          <th>Status</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {invoices.map(invoice => (
          <tr key={invoice.id}>
            <td>{invoice.id}</td>
            <td>{invoice.customerName}</td>
            <td>${invoice.amount.toFixed(2)}</td>
            <td>{invoice.status}</td>
            <td>{invoice.date}</td>
            <td>
              <button
                className="btn btn-primary btn-sm me-1"
                onClick={() => onEdit(invoice)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm me-1"
                onClick={() => onDelete(invoice.id)}
              >
                Delete
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => generateInvoicePDF(invoice)}
              >
                PDF
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
