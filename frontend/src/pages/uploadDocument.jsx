import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const UploadDocument = () => {
  const { token } = useAuth();
  const [docType, setDocType] = useState("cnic");
  const [docNumber, setDocNumber] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a document image.");
      return;
    }

    const formData = new FormData();
    formData.append("document", file);
    formData.append("doc_type", docType);
    formData.append("doc_number", docNumber);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/me/upload-doc",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setMessage(res.data.message);
      setStatus(res.data.status);
    } catch (err) {
      setMessage("Upload failed!");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Upload Document</h2>

      <form onSubmit={handleUpload}>
        <label>Document Type:</label>
        <select
          value={docType}
          onChange={(e) => setDocType(e.target.value)}
          style={{ display: "block", marginBottom: "10px" }}
        >
          <option value="cnic">CNIC</option>
          <option value="driving_license">Driving License</option>
          <option value="arms_license">Arms License</option>
          <option value="other">Other</option>
        </select>

        <label>Document Number:</label>
        <input
          type="text"
          value={docNumber}
          onChange={(e) => setDocNumber(e.target.value)}
          placeholder="Enter document number"
          style={{ display: "block", marginBottom: "10px" }}
        />

        <label>Upload Image:</label>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          style={{ display: "block", marginBottom: "15px" }}
          accept="image/*"
        />

        <button type="submit">Upload</button>
      </form>

      {message && (
        <div style={{ marginTop: "20px" }}>
          <strong>{message}</strong>
          {status === "auto_verified" && <p style={{ color: "green" }}>✓ Auto Verified</p>}
          {status === "pending" && <p style={{ color: "orange" }}>⏳ Pending admin approval</p>}
        </div>
      )}
    </div>
  );
};

export default UploadDocument;
