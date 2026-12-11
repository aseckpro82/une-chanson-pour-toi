import { Link, useLocation } from "react-router-dom";
import { commanderUrl } from "@/lib/occasions";

// Bandeau Noël daté : texte statique (pas de compte à rebours trompeur).
// - Jusqu'au 18 décembre 2026 : commande standard possible.
// - Du 19 au 22 décembre : express uniquement.
// - À partir du 23 décembre : les promesses Noël sont retirées.
function christmasPhase() {
  const now = new Date();
  const paris = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Paris" }));
  const day = paris.getDate();
  const month = paris.getMonth(); // 11 = décembre
  const year = paris.getFullYear();
  if (year !== 2026 || month !== 11) return null;
  if (day <= 18) return "standard";
  if (day <= 22) return "express";
  return null;
}

export default function ChristmasBanner() {
  const location = useLocation();
  const phase = christmasPhase();
  if (!phase) return null;

  const text =
    phase === "standard"
      ? "🎄 Noël : commandez avant le 18 décembre en standard (21 en express) pour offrir votre chanson le 24"
      : "🎄 Noël : il est encore temps en express — commandez avant le 21 décembre pour offrir votre chanson le 24";

  return (
    // mt-2 / sm:mt-6 : dégage le bandeau de l'en-tête fixe (nav top-2/top-4,
    // h-16/h-20) qui masquait son haut sur les écrans ≥ sm.
    <div className="mt-2 sm:mt-6 bg-gradient-to-r from-emerald-700 via-emerald-800 to-red-800 text-white text-center px-4 py-2.5 text-sm font-medium">
      <Link to={commanderUrl("noel", location.search)} className="hover:underline">
        {text} →
      </Link>
    </div>
  );
}
