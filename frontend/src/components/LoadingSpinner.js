import React from "react";

export default function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div className="loading-spinner">
      <div className="spinner-border text-primary me-2" role="status" />
      <span>{text}</span>
    </div>
  );
}
