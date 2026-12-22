import { ArrowLeft, Clock, Lock, ShieldCheck, Star, Target, Users } from "lucide-react";
import { useEffect, useState } from "react";

import { api } from "../services/api";

function GateScreen({ mode, pin, setPin, confirm, setConfirm, error, busy, onSubmit, onExit, lockMessage }) {
  const isSetup = mode === "setup";

  return (
    <section className="parent-gate">
      <div className="parent-gate-card">
        <span className="parent-badge">
          <ShieldCheck size={14} aria-hidden="true" /> ADULT AREA
        </span>

        <h1>{isSetup ? "Create a parent PIN" : "Enter your parent PIN"}</h1>
        <p>
          {isSetup
            ? "This PIN protects the parent area. A child should not know it. Use 4 to 6 digits."
            : "Only the parent or teacher who set this PIN can open the reports and settings."}
        </p>

        <form
          className="parent-form"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <label className="field">
            <span>{isSetup ? "New PIN" : "PIN"}</span>
            <input
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={6}
              value={pin}
              onChange={(event) => setPin(event.target.value.replace(/\D/g, ""))}
              placeholder="••••"
            />
          </label>

          {isSetup && (
            <label className="field">
              <span>Repeat PIN</span>
              <input
                type="password"
                inputMode="numeric"
                autoComplete="off"
                maxLength={6}
                value={confirm}
                onChange={(event) => setConfirm(event.target.value.replace(/\D/g, ""))}
                placeholder="••••"
              />
            </label>
          )}

          {error && <p className="form-error" role="alert">{error}</p>}
          {lockMessage && <p className="form-error" role="status">{lockMessage}</p>}

          <button type="submit" className="primary-btn" disabled={busy}>
            <Lock size={16} aria-hidden="true" />
            {busy ? "Please wait…" : isSetup ? "Create PIN" : "Unlock parent area"}
          </button>
        </form>

        <button type="button" className="back-btn" onClick={onExit}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to the child area
        </button>

        {isSetup && (
          <p className="parent-note">
            If you forget the PIN there is no email reset yet: the PIN can only be replaced by
            clearing the app data, which also deletes progress. Keep it somewhere safe.
          </p>
        )}
      </div>
    </section>
  );
}

function StudentCard({ student, token, onSaved }) {
  const [form, setForm] = useState(student.settings);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save() {
    setSaving(true);
    setMessage("");

    try {
      await api.parents.updateSettings(token, student.id, {
        dailyLimitMinutes: Number(form.dailyLimitMinutes),
        aiChatEnabled: Boolean(form.aiChatEnabled),
        microphoneEnabled: Boolean(form.microphoneEnabled),
        retainVoiceRecordings: Boolean(form.retainVoiceRecordings),
        difficultyMode: form.difficultyMode
      });
      setMessage("Saved.");
      onSaved?.();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <article className="parent-student">
      <header>
        <div>
          <h2>{student.name}</h2>
          <p>Age {student.age} · {student.completedLessons} lessons finished</p>
        </div>
        <span className="parent-stars">
          <Star size={16} aria-hidden="true" /> {student.stars}
        </span>
      </header>

      <div className="parent-stats">
        <div>
          <span><Clock size={14} aria-hidden="true" /> This week</span>
          <strong>{student.week.minutes} min</strong>
        </div>
        <div>
          <span><Target size={14} aria-hidden="true" /> Answers correct</span>
          <strong>{student.attempts.accuracy === null ? "—" : `${student.attempts.accuracy}%`}</strong>
        </div>
        <div>
          <span><Users size={14} aria-hidden="true" /> Answers given</span>
          <strong>{student.attempts.total}</strong>
        </div>
      </div>

      <div className="parent-lists">
        <div>
          <h3>Strongest areas</h3>
          {student.strengths.length === 0 ? (
            <p className="parent-muted">No completed lessons yet.</p>
          ) : (
            <ul className="chip-list">
              {student.strengths.map((area) => (
                <li key={area.name} className="chip good">{area.name} · {area.completed}</li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3>Needs more practice</h3>
          {student.needsPractice.length === 0 ? (
            <p className="parent-muted">Not enough answers yet.</p>
          ) : (
            <ul className="chip-list">
              {student.needsPractice.map((area) => (
                <li key={area.key} className="chip needs">{area.name} · {area.accuracy}%</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="parent-settings">
        <label className="field inline">
          <span>Daily limit (minutes)</span>
          <input
            type="number"
            min={5}
            max={240}
            value={form.dailyLimitMinutes}
            onChange={(event) => set("dailyLimitMinutes", event.target.value)}
          />
        </label>

        <label className="field inline">
          <span>Difficulty</span>
          <select value={form.difficultyMode} onChange={(event) => set("difficultyMode", event.target.value)}>
            <option value="auto">Automatic</option>
            <option value="age">Follow the child&apos;s age</option>
            <option value="manual">Manual</option>
          </select>
        </label>

        <label className="toggle">
          <input
            type="checkbox"
            checked={Boolean(form.aiChatEnabled)}
            onChange={(event) => set("aiChatEnabled", event.target.checked)}
          />
          <span>Allow the AI teacher</span>
        </label>

        <label className="toggle">
          <input
            type="checkbox"
            checked={Boolean(form.microphoneEnabled)}
            onChange={(event) => set("microphoneEnabled", event.target.checked)}
          />
          <span>Allow the microphone</span>
        </label>

        <label className="toggle">
          <input
            type="checkbox"
            checked={Boolean(form.retainVoiceRecordings)}
            onChange={(event) => set("retainVoiceRecordings", event.target.checked)}
          />
          <span>Keep voice recordings</span>
        </label>

        <div className="parent-save">
          <button type="button" className="primary-btn" onClick={save} disabled={saving}>
            {saving ? "Saving…" : "Save settings"}
          </button>
          {message && <span className="parent-muted" role="status">{message}</span>}
        </div>
      </div>
    </article>
  );
}

function ChangePinForm({ token, onClose, onChanged }) {
  const [currentPin, setCurrentPin] = useState("");
  const [nextPin, setNextPin] = useState("");
  const [repeatPin, setRepeatPin] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();

    if (nextPin.length < 4 || nextPin.length > 6) {
      setMessage("Use 4 to 6 digits.");
      return;
    }
    if (nextPin !== repeatPin) {
      setMessage("The two new PINs do not match.");
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      await api.parents.changePin(currentPin, nextPin);
      setMessage("PIN changed.");
      setCurrentPin("");
      setNextPin("");
      setRepeatPin("");
      onChanged?.();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="parent-student parent-pin-form" onSubmit={submit}>
      <h2>Change the parent PIN</h2>
      <p className="parent-muted">Enter the PIN you use today, then choose a new one.</p>

      <div className="parent-settings">
        <label className="field inline">
          <span>Current PIN</span>
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={6}
            value={currentPin}
            onChange={(event) => setCurrentPin(event.target.value.replace(/\D/g, ""))}
          />
        </label>

        <label className="field inline">
          <span>New PIN</span>
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={6}
            value={nextPin}
            onChange={(event) => setNextPin(event.target.value.replace(/\D/g, ""))}
          />
        </label>

        <label className="field inline">
          <span>Repeat new PIN</span>
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={6}
            value={repeatPin}
            onChange={(event) => setRepeatPin(event.target.value.replace(/\D/g, ""))}
          />
        </label>
      </div>

      <div className="parent-save">
        <button type="submit" className="primary-btn" disabled={busy}>
          {busy ? "Saving…" : "Save new PIN"}
        </button>
        <button type="button" className="back-btn" onClick={onClose}>
          Close
        </button>
        {message && <span className="parent-muted" role="status">{message}</span>}
      </div>
    </form>
  );
}

export default function ParentPage({ onExit }) {
  const [status, setStatus] = useState(null);
  const [pin, setPin] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [overview, setOverview] = useState(null);
  const [showPinForm, setShowPinForm] = useState(false);

  useEffect(() => {
    api.parents
      .status()
      .then(setStatus)
      .catch(() => setStatus({ pinIsSet: false, lockedUntil: null }));
  }, []);

  async function createPin() {
    if (pin.length < 4 || pin.length > 6) {
      setError("Use 4 to 6 digits.");
      return;
    }
    if (pin !== confirm) {
      setError("The two PINs do not match.");
      return;
    }

    setBusy(true);
    setError("");

    try {
      await api.parents.setPin(pin);
      const session = await api.parents.unlock(pin);
      setToken(session.token);
      setOverview(await api.parents.overview(session.token));
      setPin("");
      setConfirm("");
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setBusy(false);
    }
  }

  async function unlock() {
    setBusy(true);
    setError("");

    try {
      const session = await api.parents.unlock(pin);
      setToken(session.token);
      setOverview(await api.parents.overview(session.token));
      setPin("");
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setBusy(false);
    }
  }

  async function lock() {
    try {
      await api.parents.lock(token);
    } catch {
      // The session also expires by itself; locking the screen is enough.
    }
    setToken("");
    setOverview(null);
  }

  if (!status) {
    return (
      <section className="parent-gate">
        <div className="parent-gate-card">
          <p className="parent-muted">Loading the parent area…</p>
        </div>
      </section>
    );
  }

  if (!token) {
    return (
      <GateScreen
        mode={status.pinIsSet ? "unlock" : "setup"}
        pin={pin}
        setPin={setPin}
        confirm={confirm}
        setConfirm={setConfirm}
        error={error}
        busy={busy}
        onSubmit={status.pinIsSet ? unlock : createPin}
        onExit={onExit}
        lockMessage={status.lockedUntil ? "Too many wrong PINs. Wait one minute." : ""}
      />
    );
  }

  return (
    <section className="parent-area">
      <header className="parent-head">
        <div>
          <span className="parent-badge"><ShieldCheck size={14} aria-hidden="true" /> PARENT AREA</span>
          <h1>Learning report</h1>
          <p>Progress, answers and settings for every child on this computer.</p>
        </div>

        <div className="parent-head-actions">
          <button type="button" className="secondary-btn" onClick={() => setShowPinForm((open) => !open)}>
            <ShieldCheck size={15} aria-hidden="true" /> PIN
          </button>
          <button type="button" className="secondary-btn" onClick={lock}>
            <Lock size={15} aria-hidden="true" /> Lock
          </button>
          <button type="button" className="secondary-btn" onClick={onExit}>
            <ArrowLeft size={15} aria-hidden="true" /> Child area
          </button>
        </div>
      </header>

      {showPinForm && (
        <ChangePinForm token={token} onClose={() => setShowPinForm(false)} />
      )}

      {overview?.students?.length ? (
        overview.students.map((student) => (
          <StudentCard key={student.id} student={student} token={token} onSaved={async () => {
            setOverview(await api.parents.overview(token));
          }} />
        ))
      ) : (
        <p className="empty-state">No child profiles on this computer yet.</p>
      )}
    </section>
  );
}
