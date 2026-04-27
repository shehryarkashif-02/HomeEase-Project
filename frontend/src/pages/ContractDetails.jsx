// src/pages/ContractDetailsPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import DownloadContractButton from "../components/buttons/DownloadContractButton";

const ContractDetailsPage = ({ contractId }) => {
  const [contract, setContract] = useState(null);

  useEffect(() => {
    // Fetch the contract details from your backend API
    axios.get(`/api/contracts/${contractId}`)
      .then(response => {
        setContract(response.data);
      })
      .catch(error => {
        console.error("Error fetching contract details:", error);
      });
  }, [contractId]);

  if (!contract) return <div>Loading...</div>;

  return (
    <div>
      <h2>Contract Details</h2>
      <p><strong>Employer:</strong> {contract.employer_name}</p>
      <p><strong>Employee:</strong> {contract.employee_name}</p>
      <p><strong>Service:</strong> {contract.service}</p>
      <p><strong>Salary:</strong> {contract.salary}</p>
      <p><strong>Location:</strong> {contract.location}</p>
      <p><strong>Start Date:</strong> {contract.start_date}</p>
      <p><strong>End Date:</strong> {contract.end_date}</p>

      {/* Display the Download Contract button */}
      <DownloadContractButton contractId={contractId} />
    </div>
  );
};

export default ContractDetailsPage;
