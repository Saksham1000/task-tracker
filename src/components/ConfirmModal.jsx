import { useEffect } from "react";

export default function ConfirmModal({ open, title = "Confirm", message, onConfirm, onCancel, confirmText = "OK", cancelText = "Cancel" }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onCancel();
      if (e.key === "Enter") onConfirm();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onCancel, onConfirm]);

  if (!open) return null;

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onCancel();
  };

  return (
    <div className="modal" onClick={handleBackdrop} role="dialog" aria-modal="true">
      <div className="card" style={{ maxWidth: 420 }}> 
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" aria-label="Close" onClick={onCancel}>✕</button>
        </div>

        <div style={{ padding: "8px 0 12px", color: "#334155" }}>
          <p style={{ marginBottom: 8 }}>{message}</p>
        </div>

        <div className="form-actions" style={{ marginTop: 8 }}>
          <button onClick={onCancel} className="cancel-btn">{cancelText}</button>
          <button onClick={onConfirm} className="danger-btn">{confirmText}</button>
        </div>
      </div>
    </div>
  );
}
