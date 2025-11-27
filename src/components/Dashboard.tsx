import type { Invoice } from "../types/invoice";

interface DashboardProps {
  invoices: Invoice[];
}

export default function Dashboard({ invoices }: DashboardProps) {
  const totalInvoices = invoices.length;
  const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const pending = invoices.filter(inv => inv.status === "pending").length;
  const paid = invoices.filter(inv => inv.status === "paid").length;
  const overdue = invoices.filter(inv => inv.status === "overdue").length;

  return (
    <div className="container mt-4">
      <h3>Dashboard</h3>
      <div className="row mt-3">
        <div className="col-md-3">
          <div className="card text-white bg-primary mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Invoices</h5>
              <p className="card-text fs-4">{totalInvoices}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-success mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Amount</h5>
              <p className="card-text fs-4">${totalAmount}</p>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <div className="card text-dark bg-warning mb-3">
            <div className="card-body">
              <h5 className="card-title">Pending</h5>
              <p className="card-text fs-4">{pending}</p>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <div className="card text-white bg-success mb-3">
            <div className="card-body">
              <h5 className="card-title">Paid</h5>
              <p className="card-text fs-4">{paid}</p>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <div className="card text-white bg-danger mb-3">
            <div className="card-body">
              <h5 className="card-title">Overdue</h5>
              <p className="card-text fs-4">{overdue}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
