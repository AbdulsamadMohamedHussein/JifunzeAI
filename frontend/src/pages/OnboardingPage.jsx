import { useState } from "react";

export default function OnboardingPage({ onRegister, registering, error }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("6");

  function handleSubmit(event) {
    event.preventDefault();
    onRegister({ name: name.trim(), age: Number(age) });
  }

  return (
    <div className="setup-screen">
      <div className="setup-box">
        <div className="setup-logo" aria-hidden="true">📚</div>
        <h1>Welcome to JifunzeAI!</h1>
        <p>Let&apos;s create a learning profile before we begin.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="learner-name">What is your first name?</label>
          <input
            id="learner-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your first name"
            maxLength={40}
            autoComplete="off"
            required
          />

          <label htmlFor="learner-age">How old are you?</label>
          <select id="learner-age" value={age} onChange={(event) => setAge(event.target.value)}>
            {[4, 5, 6, 7].map((option) => (
              <option key={option} value={option}>{option} years old</option>
            ))}
          </select>

          <button className="primary-btn" type="submit" disabled={registering}>
            {registering ? "Getting ready…" : "Start my adventure 🚀"}
          </button>
        </form>

        {error && <p className="setup-error" role="alert">{error}</p>}

        <p className="setup-note">
          A parent or teacher should help set up this profile. We only store a first
          name and an age — nothing else about your child.
        </p>
      </div>
    </div>
  );
}
