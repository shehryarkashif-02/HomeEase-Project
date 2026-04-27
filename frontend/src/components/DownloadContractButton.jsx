// src/components/buttons/DownloadContractButton.jsx
import React from "react";
import axios from "axios";

const DownloadContractButton = ({ contractId }) => {

  // Function to download the contract PDF
  const downloadContractPdf = async (contractId) => {
    try {
      const response = await axios.get(`/api/contracts/${contractId}/download`, {
        responseType: 'blob', // To download the file as a blob
      });
      
      // Create a link element to download the PDF file
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(new Blob([response.data]));
      link.download = `Contract_${contractId}.pdf`; // Set the file name dynamically
      link.click();
    } catch (error) {
      console.error("Error downloading contract PDF:", error);
    }
  };

  return (
    <button onClick={() => downloadContractPdf(contractId)}>
      Download Contract
    </button>
  );
};

export default DownloadContractButton;
