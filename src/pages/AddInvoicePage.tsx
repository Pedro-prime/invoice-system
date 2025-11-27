import { useState } from "react";
import type { Invoice } from "../types/invoice";
import { addInvoice } from "../api/invoiceApi";

interface Props {
  onAdd: (invoice: Invoice) => void; // callback to update App state
}

export default function AddInvoicePage({ onAdd }: Props) {
  const [customerName, setCustomerName] = useState("");
  const [amount, setAmount] = useState(0);
  const [status, setStatus] = useState<Invoice["status"]>("pending");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const newInvoice = await addInvoice({ customerName, amount, status, date });
      onAdd(newInvoice); // update App state
      // Reset form
      setCustomerName("");
      setAmount(0);
      setStatus("pending");
      setDate("");
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to add invoice.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-3">
      <h5>Add Invoice</h5>
      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Customer Name</label>
          <input
            type="text"
            className="form-control"
            value={customerName}
            onChange={e => setCustomerName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Amount</label>
          <input
            type="number"
            className="form-control"
            value={amount}
            onChange={e => setAmount(Number(e.target.value))}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Status</label>
          <select
            className="form-select"
            value={status}
            onChange={e => setStatus(e.target.value as Invoice["status"])}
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
            className="form-control"
            value={date}
            onChange={e => setDate(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Adding..." : "Add Invoice"}
        </button>
      </form>
    </div>
  );
}
