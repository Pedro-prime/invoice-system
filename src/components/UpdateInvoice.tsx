import { useState } from "react";
import type { Invoice } from "../types/invoice";
import { updateInvoice } from "../api/invoiceApi";

interface Props {
  invoice: Invoice;
  onClose: () => void; // called when user cancels or update is done
  onUpdate: (updated: Invoice) => void; // called after successful update
}

export default function UpdateInvoice({ invoice, onClose, onUpdate }: Props) {
  const [formData, setFormData] = useState<Omit<Invoice, "id">>({
    customerName: invoice.customerName,
    amount: invoice.amount,
    status: invoice.status,
    date: invoice.date,
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Handle form field changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "amount" ? Number(value) : value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const updatedInvoice = await updateInvoice(invoice.id!, formData);
      onUpdate(updatedInvoice); // update parent state
      onClose(); // close the form
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to update invoice.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-3 mb-4">
      <h5>Update Invoice ID: {invoice.id}</h5>
      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Customer Name</label>
          <input
            type="text"
            name="customerName"
            className="form-control"
            value={formData.customerName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Amount</label>
          <input
            type="number"
            name="amount"
            className="form-control"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Status</label>
          <select
            name="status"
            className="form-select"
            value={formData.status}
            onChange={handleChange}
            required
          >
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
            <option value="paid">Paid</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Date</label>
          <input
            type="date"
            name="date"
            className="form-control"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-success me-2" type="submit" disabled={loading}>
          {loading ? "Updating..." : "Update"}
        </button>
        <button className="btn btn-secondary" type="button" onClick={onClose}>
          Cancel
        </button>
      </form>
    </div>
  );
}
