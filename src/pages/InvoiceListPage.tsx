import { useState, useMemo, useEffect } from "react";
import type { Invoice } from "../types/invoice";
import type { Dispatch, SetStateAction } from "react";
import InvoiceList from "../components/InvoiceList";
import UpdateInvoice from "../components/UpdateInvoice";
import { deleteInvoice, getInvoices } from "../api/invoiceApi";
import { generateInvoicesPDF } from "../utils/pdfGenerator";

interface Props {
  invoices: Invoice[];
  setInvoices: Dispatch<SetStateAction<Invoice[]>>;
}

export default function InvoiceListPage({ invoices, setInvoices }: Props) {
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"" | Invoice["status"]>("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const invoicesPerPage = 5;

  // Load invoices from JSON Server
  useEffect(() => {
    const loadInvoices = async () => {
      try {
        const data = await getInvoices();
        setInvoices(data);
      } catch (err) {
        console.error(err);
        alert("Failed to load invoices.");
      }
    };
    loadInvoices();
  }, [setInvoices]);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this invoice?")) return;
    try {
      await deleteInvoice(id);
      setInvoices(prev => prev.filter(inv => inv.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete invoice.");
    }
  };

  const handleEdit = (invoice: Invoice) => setEditingInvoice(invoice);

  const handleUpdate = (updated: Invoice) => {
    setInvoices(prev => prev.map(inv => (inv.id === updated.id ? updated : inv)));
    setEditingInvoice(null);
  };

  // Filtered invoices based on search, status, and date
  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      const matchesSearch =
        inv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.status.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter ? inv.status === statusFilter : true;

      const invoiceDate = new Date(inv.date);
      const from = fromDate ? new Date(fromDate) : null;
      const to = toDate ? new Date(toDate) : null;

      const matchesDate = (!from || invoiceDate >= from) && (!to || invoiceDate <= to);

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [invoices, searchTerm, statusFilter, fromDate, toDate]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredInvoices.length / invoicesPerPage);
  const paginatedInvoices = useMemo(() => {
    const start = (currentPage - 1) * invoicesPerPage;
    return filteredInvoices.slice(start, start + invoicesPerPage);
  }, [filteredInvoices, currentPage]);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="container mt-4">
      <h3>Invoice List</h3>

      <div className="row mb-3">
        <div className="col-md-3 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search by customer or status..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-2 mb-2">
          <select
            className="form-select"
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as "" | Invoice["status"])}
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
            <option value="paid">Paid</option>
          </select>
        </div>
        <div className="col-md-2 mb-2">
          <input
            type="date"
            className="form-control"
            value={fromDate}
            onChange={e => setFromDate(e.target.value)}
          />
        </div>
        <div className="col-md-2 mb-2">
          <input
            type="date"
            className="form-control"
            value={toDate}
            onChange={e => setToDate(e.target.value)}
          />
        </div>
        <div className="col-md-3 mb-2">
          <button
            className="btn btn-success w-100"
            onClick={() => generateInvoicesPDF(filteredInvoices)}
          >
            Export All Invoices PDF
          </button>
        </div>
      </div>

      {editingInvoice && (
        <UpdateInvoice
          invoice={editingInvoice}
          onClose={() => setEditingInvoice(null)}
          onUpdate={handleUpdate}
        />
      )}

      <InvoiceList
        invoices={paginatedInvoices}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Pagination Controls */}
      <nav>
        <ul className="pagination justify-content-center mt-3">
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => goToPage(currentPage - 1)}>
              Previous
            </button>
          </li>
          {Array.from({ length: totalPages }, (_, i) => (
            <li
              key={i + 1}
              className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
            >
              <button className="page-link" onClick={() => goToPage(i + 1)}>
                {i + 1}
              </button>
            </li>
          ))}
          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => goToPage(currentPage + 1)}>
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
