export function formatINR(amount) {
  const n = Number(amount) || 0;
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);
}

export function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function buildInvoiceText({ invoiceNo, title, lines, total, meta }) {
  const rows = [
    `Invoice No: ${invoiceNo}`,
    `Title: ${title}`,
    "",
    ...Object.entries(meta || {}).map(([k, v]) => `${k}: ${v}`),
    "",
    "Items:",
    ...lines.map((l) => `- ${l.label}  (${l.qty} x ${l.unit}) = ${l.amount}`),
    "",
    `Total: ${total}`,
    "",
    "Thank you!"
  ];
  return rows.join("\n");
}
