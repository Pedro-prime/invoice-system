import { useState } from "react";
import type { Invoice } from "../types/invoice";

interface Props {
  onAdd: (invoice: Invoice) => void;
}

export default function AddInvoice({ onAdd }: Props) {
  const [customerName, setCustomerName] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [status, setStatus] = useState<Invoice["status"]>("pending");
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !amount || !date) return alert("Please fill all fields");

    const newInvoice: Invoice = {
      id: Math.floor(Math.random() * 100000), // temporary unique id
      customerName,
      amount,
      status,
      date
    };

    onAdd(newInvoice);

    // Reset form
    setCustomerName("");
    setAmount(0);
    setStatus("pending");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="mb-2">
        <input
          type="text"
          className="form-control"
          placeholder="Customer Name"
          value={customerName}
          onChange={e => setCustomerName(e.target.value)}
        />
      </div>
      <div className="mb-2">
        <input
          type="number"
          className="form-control"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(Number(e.target.value))}
        />
      </div>
      <div className="mb-2">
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
      <div className="mb-2">
        <input
          type="date"
          className="form-control"
          value={date}
          onChange={e => setDate(e.target.value)}
        />
      </div>
      <button className="btn btn-primary" type="submit">
        Add Invoice
      </button>
    </form>
  );
}
