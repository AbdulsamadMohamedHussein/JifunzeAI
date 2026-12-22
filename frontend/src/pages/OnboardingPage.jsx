import { useState } from "react";

export default function OnboardingPage({ onRegister, registering, error, t = () => "" }) {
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
        <h1>{t("onboard.welcome") || "Welcome to JifunzeAI!"}</h1>
        <p>{t("onboard.blurb") || "Let's create a learning profile before we begin."}</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="learner-name">
            {t("onboard.name") || "What is your first name?"}
          </label>
          <input
            id="learner-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={t("onboard.namePlaceholder") || "Enter your first name"}
            maxLength={40}
            autoComplete="off"
            required
          />

          <label htmlFor="learner-age">{t("onboard.age") || "How old are you?"}</label>
          <select id="learner-age" value={age} onChange={(event) => setAge(event.target.value)}>
            {[4, 5, 6, 7].map((option) => (
              <option key={option} value={option}>
                {t("onboard.years", { age: option })}
              </option>
            ))}
          </select>

          <button className="primary-btn" type="submit" disabled={registering}>
            {registering
              ? t("onboard.busy") || "Getting ready…"
              : t("onboard.start") || "Start my adventure 🚀"}
          </button>
        </form>

        {error && <p className="setup-error" role="alert">{error}</p>}

        <p className="setup-note">
          {t("onboard.note") ||
            "A parent or teacher should help set up this profile. We only store a first name and an age — nothing else about your child."}
        </p>
      </div>
    </div>
  );
}
