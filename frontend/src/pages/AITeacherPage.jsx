import { ShieldCheck } from "lucide-react";

import PageIntro from "../components/ui/PageIntro";

const PROMPTS = [
  { key: "ai.read", target: "reading" },
  { key: "ai.speak", target: "speaking" },
  { key: "ai.objects", target: "pictures" },
  { key: "ai.manners", target: "manners" }
];

export default function AITeacherPage({ onNavigate, onSpeak, t = () => "" }) {
  return (
    <section className="ai-page">
      <div className="robot-large" aria-hidden="true">🤖</div>

      <PageIntro
        eyebrow={t("ai.eyebrow")}
        title={t("ai.title")}
        description={t("ai.description")}
      />

      <div className="ai-options">
        {PROMPTS.map((prompt) => (
          <button
            key={prompt.target}
            type="button"
            onClick={() => {
              const label = t(prompt.key);
              onSpeak({ label: label.replace(/^\S+\s/, "") });
              onNavigate(prompt.target);
            }}
          >
            {t(prompt.key)}
          </button>
        ))}
      </div>

      <p className="tip" style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center" }}>
        <ShieldCheck size={16} aria-hidden="true" />
        {t("ai.comingSoon")}
      </p>
    </section>
  );
}
