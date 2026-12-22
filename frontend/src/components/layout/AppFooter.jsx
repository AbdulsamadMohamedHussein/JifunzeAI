export default function AppFooter({ t = () => "" }) {
  return (
    <footer>
      © {new Date().getFullYear()} JifunzeAI · {t("footer.line") || "Learn with joy, grow with confidence."} ❤️
    </footer>
  );
}
