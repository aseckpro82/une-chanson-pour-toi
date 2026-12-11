import { motion } from "framer-motion";
import { CheckCircle2, PenLine, Music, Share2, Mail } from "lucide-react";

// Mise en avant du suivi de création : le client voit l'avancement de sa
// chanson dans son espace, puis reçoit un email avec le lien d'écoute.
const STEPS = [
  {
    icon: CheckCircle2,
    title: "Commande reçue",
    text: "Votre histoire est entre de bonnes mains, la création démarre.",
    state: "done",
  },
  {
    icon: PenLine,
    title: "Paroles écrites",
    text: "Vos anecdotes deviennent des paroles, avec son prénom dans le refrain.",
    state: "done",
  },
  {
    icon: Music,
    title: "Composition en cours",
    text: "La mélodie prend forme dans le style que vous avez choisi.",
    state: "current",
  },
  {
    icon: Share2,
    title: "Prête à offrir",
    text: "Écoutez-la, téléchargez-la et partagez-la à vos proches.",
    state: "todo",
  },
];

export default function TimelineShowcase({ compact = false }) {
  return (
    <div className={compact ? "" : "max-w-3xl mx-auto"}>
      <div className="bg-white rounded-3xl border border-rose-100 shadow-xl p-6 md:p-8">
        <div className="flex items-center gap-2 mb-6">
          <Mail className="w-5 h-5 text-rose-500" />
          <p className="font-bold text-gray-900">Votre espace de suivi</p>
          <span className="ml-auto text-xs font-medium text-gray-400">3 jours ouvrés · 2 en express</span>
        </div>
        <ol className="relative space-y-6">
          <span className="absolute left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-rose-300 via-purple-200 to-gray-100" aria-hidden="true" />
          {STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative flex items-start gap-4 pl-1"
            >
              <span
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                  step.state === "done"
                    ? "bg-gradient-to-br from-rose-500 to-purple-600 text-white"
                    : step.state === "current"
                      ? "bg-white border-2 border-rose-400 text-rose-500"
                      : "bg-gray-100 text-gray-400"
                }`}
              >
                <step.icon className="w-4 h-4" />
              </span>
              <div>
                <p className={`font-bold ${step.state === "todo" ? "text-gray-400" : "text-gray-900"}`}>{step.title}</p>
                <p className="text-sm text-gray-500">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-gray-600 bg-rose-50 border border-rose-100 rounded-2xl p-4">
          Dès que votre chanson est prête, vous recevez un email avec le lien vers votre page chanson :
          écoutez-la, téléchargez-la et partagez-la à la personne que vous aimez.
        </p>
      </div>
    </div>
  );
}
