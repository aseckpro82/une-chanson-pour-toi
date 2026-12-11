import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import SEO from "@/components/SEO";
import PlaylistPlayer from "@/components/audio/PlaylistPlayer";
import RatingStats from "@/components/RatingStats";
import TimelineShowcase from "@/components/TimelineShowcase";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart, Sparkles, Star, ArrowRight, Check, Clock, Shield,
  MessageCircle, Mic2, Gift, ChevronDown, ChevronUp,
} from "lucide-react";
import { getOccasion, commanderUrl } from "@/lib/occasions";
import { trackViewContent } from "@/components/FacebookPixel";

const OPTIONS = [
  { label: "Paroles calligraphiées (PDF)", price: "+4,99 €" },
  { label: "Vidéo souvenir (montage avec vos photos)", price: "+19,99 €" },
  { label: "QR code musical à imprimer et partager", price: "+6,99 €" },
  { label: "Carte vidéo personnalisée", price: "+9,99 €" },
  { label: "Lettre personnalisée", price: "+4,99 €" },
  { label: "Livraison express (2 jours ouvrés)", price: "+4,99 €" },
];

const NOEL_DATES = [
  ["Ven. 11 déc.", "Mer. 16 déc.", "Mar. 15 déc."],
  ["Lun. 14 déc.", "Jeu. 17 déc.", "Mer. 16 déc."],
  ["Ven. 18 déc.", "Mer. 23 déc.", "Mar. 22 déc."],
  ["Lun. 21 déc.", "Jeu. 24 déc. (dernier jour)", "Mer. 23 déc."],
  ["Mar. 22 déc.", "Après Noël", "Jeu. 24 déc. (dernier jour)"],
];

function FaqItem({ question, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 py-4 text-left"
      >
        <span className="font-semibold text-gray-900">{question}</span>
        {open ? <ChevronUp className="w-5 h-5 text-rose-600 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-rose-600 flex-shrink-0" />}
      </button>
      {open && <div className="pb-4 text-gray-600 leading-relaxed text-sm md:text-base">{children}</div>}
    </div>
  );
}

export default function OccasionPage({ slug }) {
  const occasion = getOccasion(slug);
  const location = useLocation();
  const orderLink = commanderUrl(slug, location.search);
  const isNoel = occasion?.christmas;

  const { data: songExamples = [] } = useQuery({
    queryKey: ["song-examples-occasion"],
    queryFn: () => base44.entities.SongExample.list("-created_date"),
    initialData: [],
  });

  const { data: testimonials = [] } = useQuery({
    queryKey: ["testimonials-occasion"],
    queryFn: () => base44.entities.Testimonial.filter({ approved: true }, "-created_date", 6),
    initialData: [],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    trackViewContent("Chanson Personnalisée", "Service", 39, "EUR");
  }, [slug]);

  if (!occasion) return null;

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={`${occasion.title} | Une Chanson Pour Toi`}
        description={`${occasion.subtitle} 39 €, prête en 3 jours ouvrés (2 en express).`}
        keywords={`chanson personnalisée ${occasion.label.toLowerCase()}, cadeau ${occasion.label.toLowerCase()}, chanson sur mesure`}
      />

      {/* Héros */}
      <section className={`relative px-4 py-16 md:py-24 overflow-hidden ${isNoel ? "bg-gradient-to-br from-emerald-50 via-white to-red-50" : "bg-gradient-to-br from-rose-50 via-white to-purple-50"}`}>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className={`mb-5 border-0 ${isNoel ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-700"}`}>
              {isNoel ? "🎄 Noël 2026" : occasion.label}
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
              {occasion.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto mb-8">
              {occasion.subtitle}
            </p>

            {isNoel && (
              <div className="max-w-2xl mx-auto mb-8 bg-white border-2 border-emerald-200 rounded-2xl p-4 md:p-5 shadow-sm text-left">
                <p className="flex items-start gap-2 text-emerald-900 font-medium">
                  <Clock className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-700" />
                  <span>
                    Commandez avant le <strong>vendredi 18 décembre</strong> en livraison standard (3 jours ouvrés)
                    pour recevoir votre chanson avant Noël. Après le 18, choisissez l'express (2 jours ouvrés)
                    jusqu'au <strong>lundi 21 décembre</strong>.
                  </span>
                </p>
              </div>
            )}

            <div className="flex flex-col items-center gap-3">
              <Link to={orderLink} onClick={() => window.scrollTo(0, 0)} className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-gray-900 hover:bg-black text-white h-16 px-8 text-lg rounded-2xl shadow-xl">
                  <Heart className="w-6 h-6 mr-3 fill-rose-500 text-rose-500" />
                  <span className="font-bold">{occasion.cta} — 39 €</span>
                </Button>
              </Link>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600 mt-2">
                <span className="flex items-center gap-1.5">
                  <span className="flex -space-x-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </span>
                  4,9/5 · 36 avis
                </span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-blue-600" /> 3 jours ouvrés · 2 en express</span>
                <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-green-600" /> Paiement sécurisé</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">Comment ça marche ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: MessageCircle,
                title: "Vous nous racontez",
                text: "Le prénom de la personne, votre lien, vos anecdotes. Des boutons d'inspiration vous aident si la page blanche vous intimide.",
                color: "from-rose-400 to-pink-500",
              },
              {
                icon: Mic2,
                title: "Vous choisissez",
                text: "Parmi 12 styles musicaux, la voix et la langue. Nous composons une chanson unique de 2 à 4 minutes.",
                color: "from-purple-400 to-indigo-500",
              },
              {
                icon: Gift,
                title: "Vous suivez, puis vous offrez",
                text: "Une timeline dans votre espace montre l'avancement. Quand la chanson est prête, vous recevez un email avec le lien pour l'écouter, la télécharger et la partager.",
                color: "from-blue-400 to-cyan-500",
              },
            ].map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className={`w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                  <step.icon className="w-9 h-9 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Idées à raconter */}
          <Card className="mt-12 p-6 md:p-8 rounded-3xl bg-gradient-to-br from-rose-50 to-purple-50 border border-rose-100 max-w-3xl mx-auto">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-rose-500" /> Des idées pour votre histoire
            </h3>
            <ul className="space-y-2 text-gray-700">
              {occasion.ideas.map((idea) => (
                <li key={idea} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-rose-500 mt-1 flex-shrink-0" /> {idea}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* Suivi de création */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Suivez la création de votre chanson</h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Pas d'attente dans le flou : vous voyez votre chanson avancer étape par étape,
            puis vous la partagez à vos proches dès qu'elle est prête.
          </p>
          <TimelineShowcase />
        </div>
      </section>

      {/* Prix */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">Prix, sans surprise</h2>
          <p className="text-center text-gray-600 mb-10">
            39 € pour la chanson ; options au choix, prix affichés avant paiement. Aucune option n'est cochée d'avance.
          </p>
          <Card className="p-6 md:p-8 rounded-3xl border-2 border-rose-200 bg-gradient-to-br from-rose-50 via-white to-purple-50 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 border-b border-rose-100">
              <div className="flex-1">
                <p className="text-xl font-bold text-gray-900">Chanson personnalisée</p>
                <p className="text-sm text-gray-600 mt-1">
                  Paroles sur mesure à partir de vos anecdotes, composition, suivi de création dans votre espace,
                  écoute, téléchargement et partage dès qu'elle est prête. 1 révision incluse.
                </p>
              </div>
              <span className="text-4xl font-bold text-gray-900">39 €</span>
            </div>
            <ul className="pt-5 space-y-3">
              {OPTIONS.map((opt) => (
                <li key={opt.label} className="flex items-center justify-between gap-4 text-gray-700">
                  <span>{opt.label}</span>
                  <span className="font-bold text-rose-600 whitespace-nowrap">{opt.price}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-500 mt-5">Le total s'affiche avant le paiement, avec la date de réception calculée.</p>
          </Card>

          {isNoel && (
            <div className="mt-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Vos dates pour Noël</h3>
              <div className="overflow-x-auto rounded-2xl border border-gray-200">
                <table className="w-full text-sm md:text-base">
                  <thead>
                    <tr className="bg-emerald-50 text-emerald-900">
                      <th className="text-left px-4 py-3 font-semibold">Vous commandez le</th>
                      <th className="text-left px-4 py-3 font-semibold">Réception standard (3 j. ouvrés)</th>
                      <th className="text-left px-4 py-3 font-semibold">Réception express (2 j. ouvrés)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NOEL_DATES.map((row) => (
                      <tr key={row[0]} className="border-t border-gray-100">
                        <td className="px-4 py-3 font-medium text-gray-900">{row[0]}</td>
                        <td className="px-4 py-3 text-gray-700">{row[1]}</td>
                        <td className="px-4 py-3 text-gray-700">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Écouter */}
      {songExamples.length > 0 && (
        <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-purple-50">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">Écoutez avant de commander</h2>
            <p className="text-center text-gray-600 mb-10">Des chansons déjà créées pour nos clients.</p>
            <PlaylistPlayer songs={songExamples} />
          </div>
        </section>
      )}

      {/* Avis */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">Ils ont offert une émotion unique</h2>
          <p className="text-center text-gray-600 mb-10">36 avis clients, note moyenne 4,9/5.</p>
          <div className="max-w-md mx-auto mb-10">
            <RatingStats title="Avis vérifiés" averageRating={4.9} totalReviews={36} distribution={{ 5: 92, 4: 6, 3: 2, 2: 0, 1: 0 }} />
          </div>
          {testimonials.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {testimonials.map((t) => (
                <Card key={t.id} className="p-5 rounded-2xl bg-gradient-to-br from-white to-rose-50 border border-rose-100 h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-rose-400 to-purple-500 flex items-center justify-center text-white font-bold">
                      {t.customer_name?.charAt(0) || "C"}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{t.customer_name}</p>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < (t.rating || 5) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">"{t.message}"</p>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-gradient-to-br from-rose-50/60 to-purple-50/60">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-10">Questions fréquentes</h2>
          <Card className="p-6 md:p-8 rounded-3xl bg-white border border-rose-100 shadow-sm">
            <FaqItem question="Quand vais-je recevoir ma chanson ?">
              <p>
                En 3 jours ouvrés en standard, 2 jours ouvrés en express. Vous suivez l'avancement sur la timeline
                de votre espace, et dès qu'elle est prête, vous recevez un email avec le lien pour l'écouter,
                la télécharger et la partager.
                {isNoel && " Pour Noël : commandez avant le vendredi 18 décembre en standard, avant le lundi 21 décembre en express."}
              </p>
            </FaqItem>
            <FaqItem question="Que contient le prix de 39 € ?">
              <p>
                Les paroles personnalisées écrites à partir de vos anecdotes, la composition de la chanson
                (2 à 4 minutes), le choix du style, de la voix et de la langue, le suivi de création dans votre
                espace, puis l'écoute, le téléchargement et le partage. Les options (vidéo souvenir, paroles
                calligraphiées, lettre, QR code, carte vidéo, express) sont payantes et affichées avant paiement :
                aucune n'est cochée d'avance.
              </p>
            </FaqItem>
            <FaqItem question="Puis-je demander un ajustement ?">
              <p>
                Oui : 1 révision est incluse dans les 39 € pour ajuster la chanson après une première écoute
                (texte ou audio, depuis votre espace). Et si nous commettons une erreur par rapport aux informations
                que vous nous avez transmises (un prénom mal orthographié, par exemple), la correction est gratuite.
              </p>
            </FaqItem>
            <FaqItem question="Et si la chanson ne me plaît pas ?">
              <p>
                Commencez par la révision incluse : elle sert exactement à ajuster ce qui ne vous convient pas.
                S'agissant d'un produit personnalisé, il n'y a pas de droit de rétractation une fois la production
                lancée. Si la chanson livrée ne correspond pas aux informations que vous nous avez transmises,
                écrivez-nous sous 14 jours : nous étudions chaque demande au cas par cas, avec une correction en
                priorité et, à titre exceptionnel, un remboursement partiel si le problème ne peut pas être corrigé.
              </p>
            </FaqItem>
            <FaqItem question={isNoel ? "Comment l'offrir le 24 décembre ?" : "Comment offrir la chanson ?"}>
              <p>
                Dès qu'elle est prête, vous recevez un email avec le lien vers votre chanson : écoutez-la,
                téléchargez-la, ou partagez le lien à la personne le jour J. Vous pouvez aussi ajouter la lettre
                personnalisée ou le QR code musical à glisser dans une carte.
              </p>
            </FaqItem>
          </Card>
        </div>
      </section>

      {/* CTA final */}
      <section className={`py-16 px-4 ${isNoel ? "bg-gradient-to-r from-emerald-700 via-emerald-800 to-red-800" : "bg-gradient-to-r from-rose-500 via-purple-600 to-rose-500"}`}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {isNoel ? "Prêt à offrir une chanson le 24 décembre ?" : "Prêt à offrir un cadeau inoubliable ?"}
          </h2>
          <p className="text-white/90 mb-8">
            {isNoel
              ? "Commandez avant le 18 décembre en standard (21 en express). 39 €, 1 révision incluse."
              : "39 €, prête en 3 jours ouvrés (2 en express), 1 révision incluse."}
          </p>
          <Link to={orderLink} onClick={() => window.scrollTo(0, 0)}>
            <Button className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-6 text-lg rounded-2xl shadow-2xl font-bold">
              <Heart className="w-5 h-5 mr-2 text-rose-500 fill-rose-500" />
              {occasion.cta}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
