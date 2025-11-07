import React, { useEffect, useState } from "react";

export default function Snackbar({ message, duration = 5000, onClose }) {
    const [visible, setVisible] = useState(!!message);

    useEffect(() => {
        if (!message) {
            setVisible(false);
            return;
        }

        setVisible(true);
        const timer = setTimeout(() => {
            setVisible(false);
            if (onClose) onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [message, duration, onClose]);

    if (!message && !visible) return null;

    const containerStyle = {
        position: "fixed",
        left: "50%",
        bottom: 24,
        transform: visible ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(12px)",
        opacity: visible ? 1 : 0,
        transition: "opacity 200ms ease, transform 200ms ease",
        background: "#323232",
        color: "#fff",
        padding: "12px 16px",
        borderRadius: 6,
        boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
        maxWidth: "90%",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: 12,
        fontSize: 14,
    };

    return (
        <div role="status" aria-live="polite" className="fixed left-1/2 bottom-4 transform translate-x-1/2 opacity 200ms ease, transform 200ms ease" style={containerStyle} aria-atomic="true">
            <div style={{ flex: 1 }}>{message}</div>
            <button
                aria-label="Close notification"
                className="text-white hover:text-gray-400"
                onClick={() => {
                    setVisible(false);
                    if (onClose) onClose();
                }}
            >
                ×
            </button>
        </div>
    );
}