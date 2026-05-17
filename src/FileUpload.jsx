import React, { useState, useRef, useEffect } from 'react';
import * as pdfjsLib from 'pdfjs-dist/webpack'; // Import pdf.js

const FileUpload = ({ onFileUpload }) => {
  const [pdfFile, setPdfFile] = useState(null);
  const [error, setError] = useState(null);
  const [pdfDoc, setPdfDoc] = useState(null); // Store the loaded PDF document
  const [pageNum, setPageNum] = useState(1); // Track the current page number
  const [totalPages, setTotalPages] = useState(0); // Track total number of pages
  const canvasRef = useRef(null); // Reference for the canvas to render PDF on

  // Handle PDF file change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setPdfFile(file);
      setError(null);
      setPageNum(1); // Reset to first page
      renderPdfPreview(file); // Generate PDF preview
    } else {
      setError("Please upload a valid PDF file.");
    }
  };

  // Render the current page of the PDF for preview
  const renderPdfPreview = async (file) => {
    const reader = new FileReader();
    reader.onload = async () => {
      const pdfData = new Uint8Array(reader.result);
      try {
        const doc = await pdfjsLib.getDocument(pdfData).promise; // Load PDF document
        setPdfDoc(doc);
        setTotalPages(doc.numPages); // Set total number of pages
        console.log("Total Pages:", doc.numPages); // Debugging output
        renderPage(pageNum); // Render the first page
      } catch (err) {
        console.error("Error loading PDF:", err);
        setError("Failed to load the PDF. Please try again.");
      }
    };

    reader.onerror = () => {
      setError("Failed to read the PDF file.");
    };

    reader.readAsArrayBuffer(file); // Read the file as array buffer
  };

  // Render a specific page
  const renderPage = async (num) => {
    if (pdfDoc) {
      try {
        const page = await pdfDoc.getPage(num); // Get the page
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        const viewport = page.getViewport({ scale: 0.5 }); // Set scale for preview size
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        // Render PDF page to canvas
        await page.render({ canvasContext: context, viewport: viewport }).promise;
        console.log(`Rendered page ${num}`); // Debugging output
      } catch (err) {
        console.error("Error rendering page:", err);
      }
    }
  };

  // Handle previous page button
  const handlePrevPage = () => {
    if (pageNum > 1) {
      setPageNum(pageNum - 1);
      renderPage(pageNum - 1);
    }
  };

  // Handle next page button
  const handleNextPage = () => {
    if (pageNum < totalPages) {
      setPageNum(pageNum + 1);
      renderPage(pageNum + 1);
    }
  };

  // Handle the PDF file upload
  const handleFileUpload = async () => {
    if (!pdfFile) return;

    const formData = new FormData();
    formData.append('file', pdfFile);

    try {
      const response = await fetch('http://127.0.0.1:5000/upload_pdf', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        onFileUpload(data); // Pass success response to parent
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to upload PDF');
      }
    } catch (error) {
      console.error("Error uploading PDF:", error);
    }
  };

  return (
    <div>
      <input type="file" accept="application/pdf" onChange={handleFileChange} />
      <button onClick={handleFileUpload}>Upload PDF</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {/* PDF Viewer */}
      {pdfFile && (
        <div>
          <h3>PDF Preview</h3>
          <canvas ref={canvasRef} style={{ border: '1px solid #ccc', marginTop: '10px' }} />
          <div style={{ marginTop: '10px' }}>
            <button onClick={handlePrevPage} disabled={pageNum <= 1}>Previous</button>
            <span>Page {pageNum} of {totalPages}</span>
            <button onClick={handleNextPage} disabled={pageNum >= totalPages}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
