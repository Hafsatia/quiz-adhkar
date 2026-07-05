import React, { useState, useEffect, useRef } from "react";

// ════════════════════════════════════════════════════════════
//  QUIZ ADHKÂR — Séminaire d'été Quranavie
//  Matin & Soir · mémorisation + mise en pratique
// ════════════════════════════════════════════════════════════

const C = {
  terracotta: "#C2664D",
  corail: "#D98B72",
  corailClair: "#E8A98F",
  peche: "#F5C9B0",
  pechePale: "#FBE4D6",
  cream: "#FDF3EC",
  creamRose: "#FBEAE0",
  brun: "#8B5E4E",
  charbon: "#5A4038",
  sauge: "#A8AE94",
  vert: "#7C8A5E",
};

// ── Banque de questions ───────────────────────────────────────
const QUESTIONS = [
  {
    type: "trou",
    moment: "matin",
    consigne: "Complète le témoignage de foi",
    arabe: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ ___ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    audio: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد",
    options: ["الْمُلْكُ", "النُّورُ", "الرِّزْقُ", "الصَّبْرُ"],
    bonne: 0,
    indice: "À Lui Seul appartient… la Royauté.",
    explication: "« Lahu-l-Mulk » signifie « À Lui la Royauté ». On affirme qu'Allah est le seul Souverain de toute chose.",
  },
  {
    type: "association",
    moment: "matin",
    consigne: "À quelle traduction correspond cette invocation ?",
    arabe: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    audio: "اللهم إني أسألك علما نافعا ورزقا طيبا وعملا متقبلا",
    options: [
      "Un savoir utile, une subsistance licite et des œuvres agréées",
      "Le pardon et la bonne santé dans ce monde et l'au-delà",
      "La protection contre le mal de mon âme et du diable",
      "La royauté, la louange et la capacité sur toute chose",
    ],
    bonne: 0,
    indice: "‘ilman nâfi‘an = un savoir…",
    explication: "Cette invocation du matin demande trois choses : le savoir utile, le rizq licite et des actes acceptés. Elle résume une vie équilibrée : connaissance, moyens, action.",
  },
  {
    type: "moment",
    moment: "matin",
    consigne: "Combien de fois récite-t-on cette invocation ?",
    arabe: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    audio: "بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم",
    options: ["1 fois", "3 fois", "7 fois", "10 fois"],
    bonne: 1,
    indice: "Matin et soir, le même nombre.",
    explication: "Cette protection se dit 3 fois matin et soir. Le hadith promet qu'aucun malheur soudain n'atteindra celui qui la maintient.",
  },
  {
    type: "trou",
    moment: "soir",
    consigne: "Complète cette invocation du soir",
    arabe: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ ___، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
    audio: "اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير",
    options: ["أَصْبَحْنَا", "سَجَدْنَا", "شَكَرْنَا", "صَلَّيْنَا"],
    bonne: 0,
    indice: "Le matin… asbahnâ.",
    explication: "« Bika amsaynâ wa bika asbahnâ » : par Toi nous voici au soir et par Toi au matin. La version du soir commence par « amsaynâ ».",
  },
  {
    type: "moment",
    moment: "soir",
    consigne: "À quel moment dit-on cette invocation ?",
    arabe: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَٰذِهِ اللَّيْلَةِ، فَتْحَهَا، وَنَصْرَهَا، وَنُورَهَا، وَبَرَكَتَهَا، وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا",
    audio: "أمسينا وأمسى الملك لله رب العالمين",
    options: ["Le matin", "Le soir", "Avant de dormir", "Après chaque prière"],
    bonne: 1,
    indice: "« Amsaynâ » vient de « masâ' »… le soir.",
    explication: "Le verbe « amsaynâ » (nous voici au soir) marque l'invocation du soir, du ‘Asr au coucher du soleil.",
  },
  {
    type: "association",
    moment: "soir",
    consigne: "Que signifie cette demande de protection ?",
    arabe: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    audio: "أعوذ بكلمات الله التامات من شر ما خلق",
    options: [
      "Je me protège par les paroles parfaites d'Allah contre le mal qu'Il a créé",
      "Je demande le bien de cette nuit et de ce qui suit",
      "J'agrée Allah comme Seigneur et l'islam comme religion",
      "Je témoigne qu'il n'est de divinité que Lui",
    ],
    bonne: 0,
    indice: "kalimât = les paroles ; tâmmât = parfaites.",
    explication: "On cherche refuge dans les « paroles parfaites » d'Allah. Se dit 3 fois le soir, protection puissante contre tout mal créé.",
  },
  {
    type: "trou",
    moment: "matin",
    consigne: "Complète le Sayyid al-Istighfâr (maître du pardon)",
    arabe: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا ___، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي؛ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    audio: "اللهم أنت ربي لا إله إلا أنت خلقتني وأنا عبدك",
    options: ["عَبْدُكَ", "وَلِيُّكَ", "ضَيْفُكَ", "خَلِيلُكَ"],
    bonne: 0,
    indice: "Tu m'as créé et je suis Ton… serviteur.",
    explication: "« Wa anâ ‘abduk » = et je suis Ton serviteur. Le Sayyid al-Istighfâr est le maître des formules de pardon : qui le dit avec certitude et meurt dans la journée entre au Paradis.",
  },
  {
    type: "moment",
    moment: "matin",
    consigne: "Cette invocation affranchit du Feu si on la dit…",
    arabe: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
    audio: "اللهم إني أصبحت أشهدك وأشهد حملة عرشك أنك أنت الله لا إله إلا أنت",
    options: ["1 fois", "2 fois", "4 fois", "100 fois"],
    bonne: 2,
    indice: "Le chiffre entre 2 et 100.",
    explication: "Qui prend Allah à témoin ainsi 4 fois le matin, Allah l'affranchit du Feu. Le témoignage sincère devant la création entière.",
  },
];

const BADGES = [
  { seuil: 0, nom: "Graine", emoji: "🌱", phrase: "Le début du chemin." },
  { seuil: 3, nom: "Pousse", emoji: "🌿", phrase: "La lumière s'installe." },
  { seuil: 6, nom: "Fleur", emoji: "🌸", phrase: "Belle constance, mâ shâ' Allah." },
  { seuil: 8, nom: "Jardin illuminé", emoji: "🕌", phrase: "Score parfait. Barak Allahu fîk." },
];

function getBadge(score) {
  let b = BADGES[0];
  for (const x of BADGES) if (score >= x.seuil) b = x;
  return b;
}

export default function QuizAdhkar() {
  const [screen, setScreen] = useState("intro"); // intro | quiz | result
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [streak, setStreak] = useState(0);
  const [answers, setAnswers] = useState([]);

  const q = QUESTIONS[i];
  const answered = chosen !== null;
  const correct = answered && chosen === q.bonne;

  function choose(idx) {
    if (answered) return;
    setChosen(idx);
    const ok = idx === q.bonne;
    if (ok) {
      setScore((sc) => sc + 1);
      setStreak((sc) => sc + 1);
    } else {
      setStreak(0);
    }
    setAnswers((a) => [...a, { q: i, ok }]);
    // explication pédagogique (affichée avec une légère temporisation pour l'effet)
    setAiLoading(true);
    setAiText("");
    setTimeout(() => {
      setAiText(q.explication);
      setAiLoading(false);
    }, 550);
  }

  function next() {
    if (i + 1 >= QUESTIONS.length) {
      setScreen("result");
      return;
    }
    setI(i + 1);
    setChosen(null);
    setShowHint(false);
    setAiText("");
  }

  function restart() {
    setScreen("intro");
    setI(0);
    setScore(0);
    setChosen(null);
    setShowHint(false);
    setAiText("");
    setStreak(0);
    setAnswers([]);
  }

  // ════════════ STYLES ════════════
  const wrap = {
    minHeight: "100vh",
    background: `radial-gradient(circle at 20% 15%, ${C.cream} 0%, ${C.creamRose} 55%, ${C.pechePale} 100%)`,
    fontFamily: "'DM Sans', system-ui, sans-serif",
    color: C.charbon,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px 16px 60px",
    boxSizing: "border-box",
  };
  const card = {
    width: "100%",
    maxWidth: 560,
    background: "rgba(255,255,255,0.66)",
    backdropFilter: "blur(8px)",
    border: `1px solid ${C.pechePale}`,
    borderRadius: 24,
    padding: "30px 26px",
    boxShadow: "0 12px 40px rgba(194,102,77,0.13)",
    boxSizing: "border-box",
  };
  const logoName = {
    fontFamily: "'Parisienne', cursive",
    fontSize: 30,
    color: C.terracotta,
    lineHeight: 1,
    textAlign: "center",
  };
  const slogan = {
    fontFamily: "'Cormorant', Georgia, serif",
    fontStyle: "italic",
    fontSize: 13,
    color: C.brun,
    textAlign: "center",
    marginTop: 2,
  };

  // ════════════ INTRO ════════════
  if (screen === "intro") {
    return (
      <div style={wrap}>
        <FontLoader />
        <div style={{ ...card, textAlign: "center", marginTop: "6vh" }}>
          <div style={logoName}>quranavie</div>
          <div style={slogan}>Le Qur'an, une vie illuminée</div>
          <div
            style={{
              display: "inline-block",
              marginTop: 22,
              background: `linear-gradient(135deg, ${C.corail}, ${C.terracotta})`,
              color: "#fff",
              fontSize: 11,
              letterSpacing: 3,
              textTransform: "uppercase",
              padding: "7px 22px",
              borderRadius: 30,
            }}
          >
            Séminaire d'été
          </div>
          <h1
            style={{
              fontFamily: "'Cormorant', Georgia, serif",
              fontWeight: 600,
              fontSize: 40,
              color: C.terracotta,
              margin: "20px 0 6px",
              lineHeight: 1.1,
            }}
          >
            Le Quiz des Adhkâr
          </h1>
          <p
            style={{
              fontFamily: "'Cormorant', Georgia, serif",
              fontStyle: "italic",
              fontSize: 18,
              color: C.brun,
              margin: "0 0 22px",
            }}
          >
            Mémorise et mets en pratique les invocations du matin & du soir
          </p>
          <div
            style={{
              fontSize: 14.5,
              lineHeight: 1.7,
              color: C.charbon,
              textAlign: "left",
              background: C.creamRose,
              borderRadius: 14,
              padding: "16px 18px",
              marginBottom: 24,
            }}
          >
            <Bullet>{QUESTIONS.length} questions : textes à trous, sens, et moments de récitation</Bullet>
            <Bullet>Écoute la prononciation arabe d'un simple toucher</Bullet>
            <Bullet>Une explication du sens à chaque réponse</Bullet>
            <Bullet>Fais grandir ton jardin : de la graine au jardin illuminé</Bullet>
          </div>
          <button style={btnPrimary} onClick={() => setScreen("quiz")}>
            Commencer
          </button>
          <p style={{ fontSize: 12, color: C.sauge, marginTop: 16, marginBottom: 0 }}>
            Bismillâh — qu'Allah facilite et mette la barakah.
          </p>
        </div>
      </div>
    );
  }

  // ════════════ RESULT ════════════
  if (screen === "result") {
    const badge = getBadge(score);
    const pct = Math.round((score / QUESTIONS.length) * 100);
    return (
      <div style={wrap}>
        <FontLoader />
        <div style={{ ...card, textAlign: "center", marginTop: "6vh" }}>
          <div style={logoName}>quranavie</div>
          <div style={slogan}>Le Qur'an, une vie illuminée</div>
          <div style={{ fontSize: 64, margin: "20px 0 4px" }}>{badge.emoji}</div>
          <h2
            style={{
              fontFamily: "'Cormorant', Georgia, serif",
              fontWeight: 600,
              fontSize: 30,
              color: C.terracotta,
              margin: "0 0 4px",
            }}
          >
            {badge.nom}
          </h2>
          <p
            style={{
              fontFamily: "'Cormorant', Georgia, serif",
              fontStyle: "italic",
              fontSize: 17,
              color: C.brun,
              margin: "0 0 20px",
            }}
          >
            {badge.phrase}
          </p>
          <div
            style={{
              fontFamily: "'Cormorant', Georgia, serif",
              fontSize: 52,
              fontWeight: 600,
              color: C.terracotta,
              lineHeight: 1,
            }}
          >
            {score}
            <span style={{ fontSize: 26, color: C.corailClair }}>/{QUESTIONS.length}</span>
          </div>
          <div
            style={{
              height: 10,
              background: C.pechePale,
              borderRadius: 10,
              overflow: "hidden",
              margin: "18px 0 8px",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${pct}%`,
                background: `linear-gradient(90deg, ${C.corailClair}, ${C.terracotta})`,
                transition: "width 0.9s ease",
              }}
            />
          </div>
          <p style={{ fontSize: 13, color: C.sauge, marginBottom: 22 }}>
            {pct}% de bonnes réponses
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ ...btnPrimary, flex: 1 }} onClick={restart}>
              Recommencer
            </button>
          </div>
          <p
            style={{
              fontFamily: "'Cormorant', Georgia, serif",
              fontStyle: "italic",
              fontSize: 15,
              color: C.brun,
              marginTop: 22,
              marginBottom: 0,
            }}
          >
            « Et la dernière de nos invocations est : louange à Allah, Seigneur de l'univers. »
          </p>
        </div>
      </div>
    );
  }

  // ════════════ QUIZ ════════════
  const momentColor = q.moment === "matin" ? C.corail : C.brun;
  return (
    <div style={wrap}>
      <FontLoader />
      <div style={{ width: "100%", maxWidth: 560, marginBottom: 14 }}>
        {/* progress */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 12, letterSpacing: 1, color: C.brun, textTransform: "uppercase" }}>
            Question {i + 1} / {QUESTIONS.length}
          </span>
          <span style={{ fontSize: 12, color: C.terracotta, fontWeight: 600 }}>
            {streak >= 2 ? `🔥 Série de ${streak}` : `Score ${score}`}
          </span>
        </div>
        <div style={{ height: 7, background: "rgba(245,201,176,0.5)", borderRadius: 8, overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${((i + (answered ? 1 : 0)) / QUESTIONS.length) * 100}%`,
              background: `linear-gradient(90deg, ${C.corailClair}, ${C.terracotta})`,
              transition: "width 0.5s ease",
            }}
          />
        </div>
      </div>

      <div style={card}>
        {/* tag moment + type */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
          <span
            style={{
              fontSize: 11,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              color: "#fff",
              background: momentColor,
              padding: "3px 12px",
              borderRadius: 20,
            }}
          >
            {q.moment === "matin" ? "☀ Matin" : "☾ Soir"}
          </span>
          <span
            style={{
              fontSize: 11,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: C.brun,
              background: C.creamRose,
              padding: "3px 12px",
              borderRadius: 20,
            }}
          >
            {q.type === "trou" ? "Texte à trou" : q.type === "association" ? "Sens" : "Récitation"}
          </span>
        </div>

        <h3
          style={{
            fontFamily: "'Cormorant', Georgia, serif",
            fontWeight: 600,
            fontSize: 22,
            color: C.terracotta,
            margin: "0 0 16px",
            lineHeight: 1.25,
          }}
        >
          {q.consigne}
        </h3>

        {/* arabe + audio */}
        <div
          style={{
            background: C.cream,
            border: `1px solid ${C.pechePale}`,
            borderRadius: 14,
            padding: "18px 18px 14px",
            marginBottom: 20,
          }}
        >
          <div
            dir="rtl"
            style={{
              fontFamily: "'Amiri', 'Traditional Arabic', serif",
              fontSize: 21,
              lineHeight: 2.05,
              color: C.brun,
              textAlign: "right",
            }}
          >
            {q.arabe}
          </div>
        </div>

        {/* indice */}
        {!answered && (
          <button
            onClick={() => setShowHint((s) => !s)}
            style={{
              background: "transparent",
              border: "none",
              color: C.corail,
              fontSize: 13,
              cursor: "pointer",
              padding: 0,
              marginBottom: 12,
              textDecoration: "underline",
            }}
          >
            {showHint ? "Masquer l'indice" : "Besoin d'un indice ?"}
          </button>
        )}
        {showHint && !answered && (
          <p
            style={{
              fontFamily: "'Cormorant', Georgia, serif",
              fontStyle: "italic",
              fontSize: 15,
              color: C.brun,
              margin: "0 0 14px",
              background: C.creamRose,
              padding: "10px 14px",
              borderRadius: 10,
            }}
          >
            {q.indice}
          </p>
        )}

        {/* options */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.options.map((opt, idx) => {
            const isArabicOpt = q.type === "trou";
            let bg = "rgba(255,255,255,0.7)";
            let border = C.pechePale;
            let color = C.charbon;
            if (answered) {
              if (idx === q.bonne) {
                bg = "rgba(124,138,94,0.14)";
                border = C.vert;
              } else if (idx === chosen) {
                bg = "rgba(194,102,77,0.10)";
                border = C.terracotta;
              }
            }
            return (
              <button
                key={idx}
                onClick={() => choose(idx)}
                disabled={answered}
                style={{
                  textAlign: isArabicOpt ? "right" : "left",
                  direction: isArabicOpt ? "rtl" : "ltr",
                  background: bg,
                  border: `1.5px solid ${border}`,
                  borderRadius: 14,
                  padding: "13px 16px",
                  fontSize: isArabicOpt ? 20 : 15,
                  fontFamily: isArabicOpt
                    ? "'Amiri', serif"
                    : "'DM Sans', sans-serif",
                  color,
                  cursor: answered ? "default" : "pointer",
                  transition: "all 0.18s ease",
                  lineHeight: 1.5,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span>{opt}</span>
                {answered && idx === q.bonne && <span style={{ color: C.vert }}>✓</span>}
                {answered && idx === chosen && idx !== q.bonne && (
                  <span style={{ color: C.terracotta }}>✕</span>
                )}
              </button>
            );
          })}
        </div>

        {/* feedback IA */}
        {answered && (
          <div
            style={{
              marginTop: 20,
              background: correct ? "rgba(124,138,94,0.10)" : C.creamRose,
              border: `1px solid ${correct ? "rgba(124,138,94,0.4)" : C.peche}`,
              borderRadius: 16,
              padding: "16px 18px",
            }}
          >
            <div
              style={{
                fontSize: 11,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                color: correct ? C.vert : C.terracotta,
                marginBottom: 8,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              {correct ? "✦ Juste" : "✦ À revoir"} · le sens
            </div>
            {aiLoading ? (
              <ThinkingDots />
            ) : (
              <p
                style={{
                  fontFamily: "'Cormorant', Georgia, serif",
                  fontSize: 16,
                  lineHeight: 1.55,
                  color: C.charbon,
                  margin: 0,
                }}
              >
                {aiText}
              </p>
            )}
            <button style={{ ...btnPrimary, marginTop: 16, width: "100%" }} onClick={next}>
              {i + 1 >= QUESTIONS.length ? "Voir mon résultat" : "Question suivante"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── petits composants ─────────────────────────────────────────
const btnPrimary = {
  background: `linear-gradient(135deg, ${C.corail}, ${C.terracotta})`,
  color: "#fff",
  border: "none",
  borderRadius: 30,
  padding: "13px 30px",
  fontSize: 16,
  fontWeight: 600,
  fontFamily: "'DM Sans', sans-serif",
  cursor: "pointer",
  boxShadow: "0 8px 20px rgba(194,102,77,0.25)",
  width: "100%",
};

function Bullet({ children }) {
  return (
    <div style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
      <span style={{ color: C.corail, marginTop: 1 }}>—</span>
      <span>{children}</span>
    </div>
  );
}

function ThinkingDots() {
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center", padding: "4px 0" }}>
      {[0, 1, 2].map((n) => (
        <span
          key={n}
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: C.corail,
            display: "inline-block",
            animation: `qpulse 1s ${n * 0.18}s infinite ease-in-out`,
          }}
        />
      ))}
      <span style={{ fontSize: 13, color: C.brun, fontStyle: "italic", marginLeft: 6 }}>
        un instant…
      </span>
      <style>{`@keyframes qpulse{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}`}</style>
    </div>
  );
}

function FontLoader() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;500;600&family=Parisienne&family=Amiri:wght@400;700&display=swap');
      *{box-sizing:border-box}
      button:focus-visible{outline:2px solid ${C.terracotta};outline-offset:2px}
      @media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
    `}</style>
  );
}
