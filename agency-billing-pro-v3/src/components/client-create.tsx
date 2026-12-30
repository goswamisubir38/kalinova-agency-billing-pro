"use client";

import { useState } from "react";

export function ClientCreate() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      const d = Object.fromEntries(new FormData(e.currentTarget));

      const r = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
      });

      const j = await r.json();

      if (!r.ok) {
        setError(j.error || "Could not save client");
        setBusy(false);
        return;
      }

      location.reload();
    } catch {
      setError("Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className="btn primary"
        onClick={() => setOpen(true)}
      >
        ＋ Add client
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#0008",
            zIndex: 20,
            display: "grid",
            placeItems: "center",
            padding: 16,
          }}
        >
          <div
            className="panel"
            style={{
              width: "min(650px,100%)",
              maxHeight: "90vh",
              overflow: "auto",
            }}
          >
            <div className="panelhead">
              <h3>New client</h3>
              <button
                type="button"
                className="btn"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>

            <form onSubmit={submit} className="formgrid">
              {field("Company name", "companyName", "text")}
              {field("Contact person", "contactName")}
              {field("Email", "email", "email")}
              {field("Phone", "phone")}
              {field("Country", "country", "text", "India")}
              {field("State", "state", "text", "West Bengal")}
              {field("City", "city")}
              {field("Postal code", "postalCode")}
              {field("GSTIN", "gstin")}
              {field("PAN", "pan")}
              {field("Currency", "currency", "text", "INR")}
              {field("Payment terms (days)", "paymentTermsDays", "number", "7")}

              <div className="formgroup full">
                {field("Billing address", "address")}
              </div>

              {error && (
                <div className="notice formgroup full">
                  {error}
                </div>
              )}

              <div
                className="formgroup full"
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                <button
                  type="submit"
                  className="btn primary"
                  disabled={busy}
                >
                  {busy ? "Saving…" : "Save client"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

function field(
  label: string,
  name: string,
  type = "text",
  value = ""
) {
  return (
    <div className="formgroup">
      <label>{label}</label>
      <input
        className="field"
        name={name}
        type={type}
        defaultValue={value}
        required={name === "companyName"}
      />
    </div>
  );
}
