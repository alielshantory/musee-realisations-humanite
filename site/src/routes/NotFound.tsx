import { Link } from "react-router-dom";
import { useLang } from "../lib/i18n";

export default function NotFound() {
  const { t } = useLang();
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center gap-6 px-6 pt-28">
      <p className="mono-num text-7xl text-[var(--room-accent)] text-glow">404 · 2046</p>
      <h1 className="font-display text-4xl font-semibold">{t("notFound")}</h1>
      <Link to="/" className="rounded-full bg-[var(--room-accent)] px-5 py-2.5 font-semibold text-[#06070A]">{t("backToHub")}</Link>
    </section>
  );
}
