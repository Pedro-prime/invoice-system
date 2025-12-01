import { useState, useEffect } from "react";
import type { Invoice } from "../types/invoice";

interface Props {
  invoice: Invoice;
  onUpdate: (updated: Invoice) => void;
  onClose: () => void;
}

export default function UpdateInvoice({ invoice, onUpdate, onClose }: Props) {
  const [customerName, setCustomerName] = useState(invoice.customerName);
  const [amount, setAmount] = useState<string>(invoice.amount.toString());
  const [status, setStatus] = useState<Invoice["status"]>(invoice.status);
  const [date, setDate] = useState(invoice.date);

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    // Reset form when invoice changes
    setCustomerName(invoice.customerName);
    setAmount(invoice.amount.toString());
    setStatus(invoice.status);
    setDate(invoice.date);
    setErrors({});
  }, [invoice]);

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!customerName.trim()) errs.customerName = "Customer name is required";
    else if (customerName.trim().length < 2)
      errs.customerName = "Customer name must be at least 2 characters";

    if (!amount) errs.amount = "Amount is required";
    else if (isNaN(Number(amount)) || Number(amount) <= 0)
      errs.amount = "Amount must be a positive number";

    if (!date) errs.date = "Date is required";

    if (!status) errs.status = "Status is required";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const updatedInvoice: Invoice = {
      ...invoice,
      customerName: customerName.trim(),
      amount: Number(amount),
      status,
      date,
    };

    onUpdate(updatedInvoice);
  };

  return (
    <div className="card p-3 mb-4">
      <h5>Update Invoice</h5>
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <input
            type="text"
            className={`form-control ${errors.customerName ? "is-invalid" : ""}`}
            placeholder="Customer Name"
            value={customerName}
            onChange={e => setCustomerName(e.target.value)}
          />
          {errors.customerName && <div className="invalid-feedback">{errors.customerName}</div>}
        </div>

        <div className="mb-2">
          <input
            type="number"
            className={`form-control ${errors.amount ? "is-invalid" : ""}`}
            placeholder="Amount"
            value={amount}
            onChange={e => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
          />
          {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
        </div>

        <div className="mb-2">
          <select
            className={`form-select ${errors.status ? "is-invalid" : ""}`}
            value={status}
            onChange={e => setStatus(e.target.value as Invoice["status"])}
          >
            <option value="">Select status</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
            <option value="paid">Paid</option>
          </select>
          {errors.status && <div className="invalid-feedback">{errors.status}</div>}
        </div>

        <div className="mb-2">
          <input
            type="date"
            className={`form-control ${errors.date ? "is-invalid" : ""}`}
            value={date}
            onChange={e => setDate(e.target.value)}
          />
          {errors.date && <div className="invalid-feedback">{errors.date}</div>}
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            Update Invoice
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
