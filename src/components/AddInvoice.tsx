import { useState } from "react";
import type { Invoice } from "../types/invoice";

interface Props {
  onAdd: (invoice: Invoice) => void;
}

export default function AddInvoice({ onAdd }: Props) {
  const [customerName, setCustomerName] = useState("");
  const [amount, setAmount] = useState<string>(""); // keep as string for validation
  const [status, setStatus] = useState<Invoice["status"]>("pending");
  const [date, setDate] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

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

    const newInvoice: Invoice = {
      id: Math.floor(Math.random() * 100000),
      customerName: customerName.trim(),
      amount: Number(amount),
      status,
      date,
    };

    onAdd(newInvoice);

    // Reset form
    setCustomerName("");
    setAmount("");
    setStatus("pending");
    setDate("");
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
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
          onChange={e => setAmount(e.target.value.replace(/[^0-9.]/g, ""))} // remove non-numeric chars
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

      <button className="btn btn-primary" type="submit">
        Add Invoice
      </button>
    </form>
  );
}
