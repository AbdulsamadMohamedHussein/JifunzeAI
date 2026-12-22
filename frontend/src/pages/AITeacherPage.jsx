import { ShieldCheck } from "lucide-react";

import PageIntro from "../components/ui/PageIntro";

const PROMPTS = [
  { label: "📖 Help me read", target: "reading" },
  { label: "🗣️ Help me speak", target: "speaking" },
  { label: "🖼️ Show me objects", target: "pictures" },
  { label: "💚 Teach me manners", target: "manners" }
];

export default function AITeacherPage({ onNavigate, onSpeak }) {
  return (
    <section className="ai-page">
      <div className="robot-large" aria-hidden="true">🤖</div>

      <PageIntro
        eyebrow="YOUR FRIENDLY LEARNING COMPANION"
        title="Hello, little learner!"
        description="I am your JifunzeAI teacher. I can help you practise words, reading and speaking."
      />

      <div className="ai-options">
        {PROMPTS.map((prompt) => (
          <button
            key={prompt.target}
            type="button"
            onClick={() => {
              onSpeak({ label: prompt.label.replace(/^\S+\s/, "") });
              onNavigate(prompt.target);
            }}
          >
            {prompt.label}
          </button>
        ))}
      </div>

      <p className="tip" style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center" }}>
        <ShieldCheck size={16} aria-hidden="true" />
        The talking AI teacher arrives in Phase 9. Until then, a parent or teacher stays in charge.
      </p>
    </section>
  );
}
