// backend/utils/pdfGenerator.js
let PDFDocument = null;
try {
  PDFDocument = require("pdfkit");
} catch {
  // Optional dependency; falls back to UTF-8 text buffer if pdfkit is not installed
  PDFDocument = null;
}

const generateContractPdf = async (
  contractId,
  employerName,
  employeeName,
  service,
  salary,
  jobType,
  location,
  startDate,
  endDate
) => {
  if (!PDFDocument) {
    const textContent = [
      `HOMEEASE SERVICE CONTRACT #${contractId}`,
      `========================================`,
      `Employer: ${employerName || "N/A"}`,
      `Employee: ${employeeName || "N/A"}`,
      `Service: ${service}`,
      `Salary: Rs. ${salary}`,
      `Job Type: ${jobType}`,
      `Location: ${location}`,
      `Start Date: ${startDate}`,
      `End Date: ${endDate}`,
      ``,
      `Agreement: This is a contract between the employer and employee for the terms listed above.`,
    ].join("\n");
    return Buffer.from(textContent, "utf8");
  }

  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const buffers = [];
      doc.on("data", buffers.push.bind(buffers));
      doc.on("end", () => resolve(Buffer.concat(buffers)));
      doc.on("error", reject);

      doc
        .fontSize(12)
        .text(`Contract ID: ${contractId}`, { underline: true })
        .moveDown()
        .text(`Employer: ${employerName}`)
        .text(`Employee: ${employeeName}`)
        .text(`Service: ${service}`)
        .text(`Salary: ${salary}`)
        .text(`Job Type: ${jobType}`)
        .text(`Location: ${location}`)
        .text(`Start Date: ${startDate}`)
        .text(`End Date: ${endDate}`)
        .moveDown()
        .text("Agreement: This is a contract between the employer and employee for the terms listed above.");

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};

module.exports = { generateContractPdf };
