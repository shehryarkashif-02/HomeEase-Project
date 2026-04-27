// backend/utils/pdfGenerator.js
const PDFDocument = require("pdfkit");
const fs = require("fs");

const generateContractPdf = async (contractId, employerName, employeeName, service, salary, jobType, location, startDate, endDate) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();

    // Create a buffer to store the PDF
    const buffers = [];
    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => {
      const pdfBuffer = Buffer.concat(buffers);
      resolve(pdfBuffer);
    });

    // Set up the document content
    doc.fontSize(12)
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
      .moveDown();

    doc.text("Agreement: This is a contract between the employer and employee for the terms listed above.")
      .moveDown();

    // End the document
    doc.end();
  });
};

module.exports = { generateContractPdf };
