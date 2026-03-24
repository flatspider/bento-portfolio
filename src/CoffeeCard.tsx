import { useState, FormEvent } from "react";

type CardState = "idle" | "form" | "submitting" | "sent";

export default function CoffeeCard() {
  const [state, setState] = useState<CardState>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [when, setWhen] = useState("flexible");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState("submitting");
    try {
      await fetch("https://api.getaweeklyupdate.com/api/coffee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, when }),
      });
      setState("sent");
    } catch {
      setState("form");
    }
  };

  return (
    <div className="coffee-card">
      {/* Idle State */}
      <div className={`coffee-state ${state === "idle" ? "coffee-state--active" : ""}`}>
        <h2 className="coffee-headline">
          In NYC? Let me buy YOU a{" "}
          <span className="coffee-swap">
            <span className="coffee-swap-word coffee-swap-word--coffee">coffee</span>
            <span className="coffee-swap-word coffee-swap-word--beer">or beer</span>
          </span>
          :
        </h2>
        <button className="coffee-cta" onClick={() => setState("form")}>
          Get free coffee &rarr;
        </button>
      </div>

      {/* Form State */}
      <div className={`coffee-state ${state === "form" || state === "submitting" ? "coffee-state--active" : ""}`}>
        <span className="label">Let's grab coffee</span>
        <form className="coffee-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="coffee-input"
            required
            disabled={state === "submitting"}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="coffee-input"
            required
            disabled={state === "submitting"}
          />
          <select
            value={when}
            onChange={(e) => setWhen(e.target.value)}
            className="coffee-select"
            disabled={state === "submitting"}
          >
            <option value="this-week">This week</option>
            <option value="next-week">Next week</option>
            <option value="flexible">Flexible</option>
          </select>
          <div className="coffee-form-actions">
            <button
              type="button"
              className="coffee-back"
              onClick={() => setState("idle")}
              disabled={state === "submitting"}
            >
              Back
            </button>
            <button
              type="submit"
              className="coffee-submit"
              disabled={state === "submitting"}
            >
              {state === "submitting" ? (
                <span className="coffee-spinner" />
              ) : (
                <>Send &rarr;</>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Success State */}
      <div className={`coffee-state coffee-state--success ${state === "sent" ? "coffee-state--active" : ""}`}>
        <p className="coffee-success-text">See you soon &#9749;</p>
      </div>
    </div>
  );
}
