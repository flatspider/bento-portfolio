import { useState, type FormEvent } from "react";

type CardState = "idle" | "form" | "submitting" | "sent";

const MIN_SUBMIT_MS = 2500;
const RESUBMIT_COOLDOWN_MS = 30 * 60 * 1000;
const COFFEE_FORM_COOLDOWN_KEY = "coffee-form-last-submitted-at";

export default function CoffeeCard() {
  const [state, setState] = useState<CardState>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [when, setWhen] = useState("flexible");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [formOpenedAt, setFormOpenedAt] = useState(0);

  const openForm = () => {
    setError("");
    setFormOpenedAt(Date.now());
    setState("form");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (website.trim()) {
      setState("sent");
      return;
    }

    const now = Date.now();
    const submittedTooFast = now - formOpenedAt < MIN_SUBMIT_MS;
    if (submittedTooFast) {
      setError("Please take a second and try again.");
      return;
    }

    const lastSubmittedAt = Number(
      window.localStorage.getItem(COFFEE_FORM_COOLDOWN_KEY) ?? 0,
    );
    const inCooldown = lastSubmittedAt && now - lastSubmittedAt < RESUBMIT_COOLDOWN_MS;
    if (inCooldown) {
      setError("I already got your note. Please try again a bit later.");
      return;
    }

    setState("submitting");
    try {
      const response = await fetch("https://api.getaweeklyupdate.com/api/coffee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, when }),
      });
      if (!response.ok) {
        throw new Error("Request failed");
      }

      window.localStorage.setItem(COFFEE_FORM_COOLDOWN_KEY, String(now));
      setState("sent");
    } catch {
      setError("That didn’t go through. Please try again in a moment.");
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
        <button className="coffee-cta" onClick={openForm}>
          Get free coffee &rarr;
        </button>
      </div>

      {/* Form State */}
      <div className={`coffee-state ${state === "form" || state === "submitting" ? "coffee-state--active" : ""}`}>
        <span className="label">Let's grab coffee</span>
        <form className="coffee-form" onSubmit={handleSubmit}>
          <div className="coffee-honeypot" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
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
              onClick={() => {
                setError("");
                setState("idle");
              }}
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
          {error ? (
            <p className="coffee-form-message" aria-live="polite">
              {error}
            </p>
          ) : null}
        </form>
      </div>

      {/* Success State */}
      <div className={`coffee-state coffee-state--success ${state === "sent" ? "coffee-state--active" : ""}`}>
        <p className="coffee-success-text">See you soon &#9749;</p>
      </div>
    </div>
  );
}
