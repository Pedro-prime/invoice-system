import jsPDF from "jspdf";
import type { Invoice } from "../types/invoice";

// Generate PDF for a single invoice
export const generateInvoicePDF = (invoice: Invoice) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Invoice", 105, 20, { align: "center" });

  doc.setFontSize(12);
  doc.text(`ID: ${invoice.id}`, 20, 40);
  doc.text(`Customer Name: ${invoice.customerName}`, 20, 50);
  doc.text(`Amount: $${invoice.amount.toFixed(2)}`, 20, 60);
  doc.text(`Status: ${invoice.status}`, 20, 70);
  doc.text(`Date: ${invoice.date}`, 20, 80);

  doc.save(`Invoice_${invoice.id}.pdf`);
};

// Generate PDF for all invoices
export const generateInvoicesPDF = (invoices: Invoice[]) => {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("Invoices List", 105, 20, { align: "center" });

  doc.setFontSize(12);
  let y = 40;

  invoices.forEach(inv => {
    doc.text(
      `ID: ${inv.id} | ${inv.customerName} | $${inv.amount.toFixed(2)} | ${inv.status} | ${inv.date}`,
      20,
      y
    );
    y += 10;

    if (y > 280) {
      doc.addPage();
      y = 20;
    }
  });

  doc.save("Invoices_List.pdf");
};
