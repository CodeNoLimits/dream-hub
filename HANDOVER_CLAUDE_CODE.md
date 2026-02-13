# 🔥 DREAM HUB — HANDOVER CLAUDE CODE

## Amélioration & Perfectionnement | Février 2026

---

## TL;DR

Dream Hub est un dashboard Next.js 16 qui auto-génère des landing pages luxueuses pour tous les fichiers et projets du dossier `claude web projects`. Construit par AntiGravity (Gemini), il est **fonctionnel mais brut** — il a besoin d'un passage Claude Code pour atteindre le niveau world-class.

**Repo:** https://github.com/CodeNoLimits/dream-hub
**Live:** https://dream-ba3o9yoii-dream-ais-projects.vercel.app/
**Local:** `cd ~/Desktop/claude\ web\ projects/dream-hub && npm run dev -- -p 3001`

---

## ARCHITECTURE ACTUELLE (19 fichiers)

```
dream-hub/
├── content/                          ← 9 MD stratégiques (bundled pour Vercel)
│   ├── ARCHITECTURE.md
│   ├── CRITICAL_FIXES_NEEDED.md
│   ├── DEEPTHINK_FUNDRAISING_STRATEGY.md
│   ├── HANDOVER_CLAUDE_CODE.md
│   ├── MASTER-HANDOVER.md
│   ├── RESEARCH_AI_AUTOMATION_2026.md
│   ├── START_HERE_SYNC_ANALYSIS.md
│   ├── SYNC_EXECUTIVE_SUMMARY.md
│   └── SYNC_REPORT.md
├── src/
│   ├── app/
│   │   ├── page.tsx                  ← Dashboard: "Documents" + "Projects" grids
│   │   ├── actions.ts                ← Server action: askGemini (gemini-2.0-flash)
│   │   ├── layout.tsx                ← Root layout (Nano Banana theme)
│   │   ├── globals.css               ← Tailwind + CSS variables
│   │   ├── api/tts/route.ts          ← Gemini 2.5 Flash TTS endpoint
│   │   ├── doc/[slug]/page.tsx       ← 9 landing pages dédiées par document
│   │   ├── knowledge/page.tsx        ← Knowledge Base (tous MDs agrégés)
│   │   └── project/[...slug]/page.tsx ← Explorateur projets/fichiers
│   ├── components/
│   │   ├── AIChatWidget.tsx          ← Chat IA contextuel + localStorage
│   │   ├── AnalyticsChart.tsx        ← Pie chart Recharts
│   │   ├── GeminiTTSPlayer.tsx       ← Lecteur TTS Gemini + fallback Web Speech
│   │   ├── ProjectCard.tsx           ← Card projet pour le dashboard
│   │   └── SpeechPlayer.tsx          ← Ancien lecteur TTS (Web Speech seul)
│   └── lib/
│       ├── doc-registry.ts           ← Registre 9 docs → slug, type, couleur, icône
│       ├── filesystem.ts             ← Scanner récursif du filesystem
│       ├── knowledge.ts              ← Agrégateur de tous les .md
│       ├── types.ts                  ← DreamNode interface
│       └── utils.ts                  ← cn() helper
├── package.json                      ← Next.js 16, Tailwind, Framer Motion, Recharts
└── .vercel/project.json              ← projectId: prj_NIXRHVpqBjPnC8GVlZuTWpLSfZKi
```

## STACK

| Tech                  | Version            | Usage                          |
| --------------------- | ------------------ | ------------------------------ |
| Next.js               | 16.1.6 (Turbopack) | Framework                      |
| React                 | 19                 | UI                             |
| Tailwind CSS          | 4                  | Styling                        |
| Framer Motion         | 12                 | Animations                     |
| Recharts              | 2.15               | Graphiques                     |
| react-markdown        | 10                 | Rendu Markdown                 |
| @google/generative-ai | -                  | Gemini Chat (2.0 Flash)        |
| @google/genai         | -                  | Gemini TTS (2.5 Flash Preview) |

**API Key Gemini:** `AIzaSyDflluub_b2MyvYhsrPKe5MJLt2ybTdI7U` (hardcodé — à mettre en .env)

---

## ROUTES

| Route                | Fichier                          | Description                                                       |
| -------------------- | -------------------------------- | ----------------------------------------------------------------- |
| `/`                  | `app/page.tsx`                   | Dashboard: 9 cards documents + folder projects                    |
| `/doc/[slug]`        | `app/doc/[slug]/page.tsx`        | Landing page dédiée par document (TOC, hero, stats, TTS, AI chat) |
| `/knowledge`         | `app/knowledge/page.tsx`         | Tous les MDs agrégés dans un flux                                 |
| `/project/[...slug]` | `app/project/[...slug]/page.tsx` | Navigateur de projets/fichiers                                    |
| `/api/tts`           | `app/api/tts/route.ts`           | POST endpoint pour Gemini 2.5 Flash TTS                           |

---

## CE QUI MARCHE ✅

1. Build 0 erreurs
2. 9 landing pages `/doc/[slug]` avec contenu réel + TOC + stats
3. Dashboard avec 2 sections (Documents + Projects)
4. AI Chat contextuel (passe le contenu du doc au Gemini)
5. Chat persistence localStorage
6. TTS endpoint Gemini 2.5 Flash + fallback Web Speech
7. Knowledge Base agrégée
8. Vercel deployed (protection désactivée)

## CE QUI DOIT ÊTRE AMÉLIORÉ 🔧

### 1. DESIGN — Niveau Actuel: 6/10, Objectif: 10/10

- [ ] **Home dashboard** est trop basique — les cards documents sont plates, pas de hover effects, pas de micro-animations
- [ ] **Landing pages `/doc/`** ont besoin de polish: les tables markdown ne sont pas assez lisibles, le code n'a pas de syntax highlighting, les blocs `>` quotes sont ordinaires
- [ ] **Responsive** est minimal — tester et fixer mobile
- [ ] **Navigation globale** manquante — pas de navbar, pas de breadcrumbs
- [ ] **Color coding** par type de document (investor=vert, research=violet, etc.) n'est pas assez visible
- [ ] **Animations** sont quasi absentes — ajouter Framer Motion sur les cards, page transitions
- [ ] **Font** — ajouter Google Fonts (Inter ou Outfit pour le body, Playfair Display pour les titres serif)

### 2. CONTENU — Les 10 Dossiers Projets

- [ ] Les dossiers projets (ariel-kavkom, barukh-sagit, etc.) n'ont PAS de landing pages dédiées sur Vercel — le filesystem scanner ne peut pas lire le parent dir en serverless
- [ ] **Solution:** Copier les fichiers critiques (README, MANIFEST, PROJECT_STRUCTURE) de chaque projet dans `content/projects/` et les servir statiquement
- [ ] Chaque projet devrait avoir une card avec: nom, stack, status (%), revenue, lien vers sous-pages

### 3. AI CHAT — Niveau Actuel: 7/10

- [ ] Le contexte est tronqué à 4000 chars — monter à 8000+ ou utiliser l'embedding
- [ ] Pas de "system prompt" adapté par type de doc (investor pitch vs tech research)
- [ ] Ajouter un bouton "Clear Chat"
- [ ] Afficher le markdown dans les réponses AI (actuellement texte brut)

### 4. TTS — Niveau Actuel: 5/10

- [ ] Le TTS ne fonctionne que sur les premiers 1500 chars
- [ ] Pas de sélection de voix (Kore est hardcodé)
- [ ] Pas de contrôle de vitesse/pause
- [ ] Idéalement: TTS par section (cliquer sur un H2 pour lire cette section)

### 5. FONCTIONNALITÉS MANQUANTES

- [ ] **Search global** — la barre de recherche dans Knowledge Base est un placeholder
- [ ] **Dark/Light toggle** — tout est dark only
- [ ] **Favoris/Bookmarks** — marquer des documents comme favoris (localStorage)
- [ ] **PDF export** — exporter une landing page en PDF
- [ ] **Share links** — bouton pour copier l'URL d'une page
- [ ] **Analytics dashboard** — le AnalyticsChart est basique, pas utilisé sur les pages doc

### 6. SÉCURITÉ

- [ ] **API Key Gemini** est hardcodée dans `actions.ts` et `api/tts/route.ts` → MIGRER vers `.env.local`
- [ ] Ajouter rate limiting sur `/api/tts` (c'est un endpoint coûteux)

### 7. PERFORMANCE

- [ ] Les 9 MD files sont lus à chaque request — ajouter du caching
- [ ] Les images dans `public/` ne sont pas optimisées (next/image)
- [ ] Lighthouse score à vérifier et optimiser

---

## PRIORITÉS (dans l'ordre)

1. **🔴 Navbar + Navigation** — C'est le plus gros manque UX
2. **🔴 Design polish** — Hover effects, animations, typography
3. **🔴 Sécurité API key** → `.env.local`
4. **🟡 Search fonctionnel** dans Knowledge Base
5. **🟡 Projets sur Vercel** — bundler les READMEs
6. **🟡 TTS amélioré** — par section, multi-voix
7. **🟢 AI Chat** — markdown rendering, system prompts par type

---

## COMMANDES

```bash
# Dev
cd ~/Desktop/claude\ web\ projects/dream-hub
npm run dev -- -p 3001

# Build
npm run build

# Deploy
npx vercel --yes --prod

# Git
git add -A && git commit -m "feat: ..." && git push origin main
```

---

## FICHIERS CLÉS À LIRE EN PREMIER

1. `src/app/page.tsx` — Le dashboard (point d'entrée)
2. `src/lib/doc-registry.ts` — Le registre des 9 documents
3. `src/app/doc/[slug]/page.tsx` — Le template de landing page
4. `src/app/actions.ts` — Le server action Gemini
5. `src/components/AIChatWidget.tsx` — Le widget chat

---

_Handover créé le 13 Février 2026 par AntiGravity (Gemini)_
_Na Nach Nachma Nachman MeUman_
