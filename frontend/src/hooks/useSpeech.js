import { useCallback, useEffect, useRef, useState } from "react";

const LANGUAGE_CODES = { en: "en-KE", sw: "sw-KE" };

/**
 * Child-friendly text to speech built on the voices Windows already provides.
 * No audio ever leaves the device.
 */
export function useSpeech() {
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const [speaking, setSpeaking] = useState(false);
  const voicesRef = useRef([]);

  useEffect(() => {
    if (!supported) return undefined;

    function loadVoices() {
      voicesRef.current = window.speechSynthesis.getVoices();
    }

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback((text, { language = "en", rate = 0.85 } = {}) => {
    if (!supported || !text) return false;

    const synthesis = window.speechSynthesis;
    synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const code = LANGUAGE_CODES[language] || LANGUAGE_CODES.en;
    const voice = voicesRef.current.find((candidate) => candidate.lang === code)
      || voicesRef.current.find((candidate) => candidate.lang?.startsWith(code.slice(0, 2)));

    if (voice) utterance.voice = voice;
    utterance.lang = code;
    utterance.rate = rate;
    utterance.pitch = 1.05;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    synthesis.speak(utterance);
    return true;
  }, [supported]);

  return { speak, stop, speaking, supported };
}
