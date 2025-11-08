# Agent SingeScope

Application Next.js qui orchestre un agent créatif pour produire :

- Une histoire complète mettant en scène Kiko, un singe vlogueur explorateur.
- Un brief prêt à l’emploi pour générer une vidéo via Google Veo 3.
- Un plan de publication optimisé pour YouTube (titre, description, tags, checklist).

## 🚀 Démarrage rapide

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## ⚙️ Configuration requise

- Node.js 18+
- Variable d’environnement `OPENAI_API_KEY` définie (clé API OpenAI compatible Responses API).

## 📂 Structure

- `app/` : pages Next.js (App Router) et route API `/api/agent`.
- `lib/` : orchestrateur des prompts et helpers OpenAI.
- `components/` : composants utilitaires (initialisation du thème).

## ✨ Fonctionnalités

- Formulaire guidé pour définir sujet, ton, langue et durée du vlog.
- Orchestration multi-prompts (story, beats narratifs, prompt Veo 3, publication YouTube).
- Validation stricte côté serveur avec Zod pour fiabiliser les réponses du modèle.
- Interface responsive en français avec rendu clair des livrables.

## 🧪 Scripts

- `npm run dev` : serveur de développement.
- `npm run build` : build de production.
- `npm run start` : serveur de production.
- `npm run lint` : linting ESLint (flat config).

## 📄 Licence

MIT.
