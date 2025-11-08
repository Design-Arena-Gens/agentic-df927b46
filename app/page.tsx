"use client";

import { FormEvent, useMemo, useState } from "react";
import type { AgentPayload, AgentResponse } from "@/lib/types";

const defaultPayload: AgentPayload = {
  sujet: "Kiko, le singe vlogueur, explore un marché flottant futuriste",
  ton: "énergique et humoristique",
  langue: "fr",
  dureeMinutes: 6,
  focus: "Mettre en scène des découvertes loufoques qui surprennent le public"
};

type Status = "idle" | "loading" | "error" | "success";

export default function Page() {
  const [form, setForm] = useState(defaultPayload);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<AgentResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = useMemo(() => status !== "loading", [status]);

  const handleChange = (key: keyof AgentPayload) => (value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: key === "dureeMinutes" ? Number(value) : value
    }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    setStatus("loading");
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload?.details ?? payload?.error ?? "Erreur inconnue");
      }

      const data = (await response.json()) as AgentResponse;
      setResult(data);
      setStatus("success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erreur inattendue";
      setError(message);
      setStatus("error");
    }
  };

  return (
    <main>
      <section className="grid">
        <header className="card grid" style={{ gap: "18px" }}>
          <span className="badge">Agent SingeScope</span>
          <h1>Crée des vlogs irrésistibles avec Kiko le singe explorateur</h1>
          <p className="muted">
            Génère une histoire complète, un brief vidéo Veo 3 et un plan de publication YouTube en un clic.
            L&apos;agent orchestre chaque étape et te livre un package prêt à tourner et publier.
          </p>
        </header>

        <form className="card grid" style={{ gap: "20px" }} onSubmit={onSubmit}>
          <div className="grid" style={{ gap: "12px" }}>
            <div>
              <label htmlFor="sujet">Sujet du vlog</label>
              <textarea
                id="sujet"
                required
                minLength={3}
                rows={3}
                value={form.sujet}
                onChange={(event) => handleChange("sujet")(event.target.value)}
              />
            </div>
            <div className="two-column">
              <div>
                <label htmlFor="ton">Ton souhaité</label>
                <input
                  id="ton"
                  required
                  value={form.ton}
                  onChange={(event) => handleChange("ton")(event.target.value)}
                />
              </div>
              <div>
                <label htmlFor="langue">Langue</label>
                <select
                  id="langue"
                  value={form.langue}
                  onChange={(event) => handleChange("langue")(event.target.value)}
                >
                  <option value="fr">Français</option>
                  <option value="en">Anglais</option>
                  <option value="es">Espagnol</option>
                </select>
              </div>
            </div>
            <div className="two-column">
              <div>
                <label htmlFor="duree">Durée approximative (minutes)</label>
                <input
                  id="duree"
                  type="number"
                  min={1}
                  max={60}
                  value={form.dureeMinutes}
                  onChange={(event) => handleChange("dureeMinutes")(event.target.value)}
                />
              </div>
              <div>
                <label htmlFor="focus">Focus créatif</label>
                <input
                  id="focus"
                  required
                  value={form.focus}
                  onChange={(event) => handleChange("focus")(event.target.value)}
                />
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "18px" }}>
            <div>
              <p className="small">
                Lancement complet: Story + Prompt Veo 3 + plan YouTube. Prévois quelques secondes pour le calcul.
              </p>
              {error ? (
                <p className="small" style={{ color: "#ef4444" }}>
                  {error}
                </p>
              ) : null}
            </div>
            <button className="primary-button" type="submit" disabled={!canSubmit}>
              {status === "loading" ? (
                <>
                  <span className="loader" />
                  <span>Génération…</span>
                </>
              ) : (
                <>Lancer l&apos;agent</>
              )}
            </button>
          </div>
        </form>

        {result ? (
          <section className="output-section">
            <article className="card output-card">
              <h2>Histoire du vlog</h2>
              <pre>{result.histoire}</pre>
            </article>

            <article className="card output-card">
              <h2>Beats narratifs</h2>
              <div className="grid">
                {result.beats.map((beat, index) => (
                  <div key={beat.titre + index} className="grid" style={{ gap: "6px" }}>
                    <h3>{beat.titre}</h3>
                    <p className="muted">{beat.resume}</p>
                    <p>
                      <strong>Moment drôle:</strong> {beat.momentDrole}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <article className="card output-card">
              <h2>Brief Veo 3</h2>
              <div className="grid" style={{ gap: "12px" }}>
                <div>
                  <h3>Prompt principal (EN)</h3>
                  <pre>{result.video.promptVeo3}</pre>
                </div>
                <div>
                  <h3>Narration</h3>
                  <pre>{result.video.narration}</pre>
                </div>
                <div>
                  <h3>Plans suggérés</h3>
                  <ul>
                    {result.video.listePlans.map((plan, index) => (
                      <li key={plan + index}>{plan}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Conseils production</h3>
                  <ul>
                    {result.video.conseilsProduction.map((tip, index) => (
                      <li key={tip + index}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            <article className="card output-card">
              <h2>Publication YouTube</h2>
              <div className="grid" style={{ gap: "12px" }}>
                <div>
                  <h3>Titre proposé</h3>
                  <p>{result.publication.titreVideo}</p>
                </div>
                <div>
                  <h3>Description optimisée</h3>
                  <pre>{result.publication.description}</pre>
                </div>
                <div>
                  <h3>Tags</h3>
                  <p>{result.publication.tags.join(", ")}</p>
                </div>
                <div>
                  <h3>Métadonnées</h3>
                  <ul>
                    <li>
                      <strong>Playlist:</strong> {result.publication.meta.playlist}
                    </li>
                    <li>
                      <strong>Miniature:</strong> {result.publication.meta.miniature}
                    </li>
                    <li>
                      <strong>Timing idéal:</strong> {result.publication.meta.timingPublication}
                    </li>
                    <li>
                      <strong>Appels à l&apos;action:</strong> {result.publication.meta.appelsAction.join(" · ")}
                    </li>
                  </ul>
                </div>
                <div>
                  <h3>Checklist publication</h3>
                  <ol>
                    {result.publication.actions.map((action, index) => (
                      <li key={action + index}>{action}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>

            <article className="card output-card">
              <h2>Optimisations prochaines vidéos</h2>
              <ol>
                {result.recommandations.map((item, index) => (
                  <li key={item + index}>{item}</li>
                ))}
              </ol>
            </article>
          </section>
        ) : status === "loading" ? (
          <article className="card output-card">
            <h2>L&apos;agent travaille…</h2>
            <p className="muted">Kiko rassemble les idées les plus drôles et prépare ton package complet.</p>
          </article>
        ) : null}
      </section>
    </main>
  );
}
