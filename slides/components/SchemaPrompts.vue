<!--
  Ingénierie des prompts : chaîne d'étapes d'une étude sur l'EDS,
  pilotée par un modèle de langage, avec une boucle de retour.
  Inspiré du schéma de Matt Pocock (grill-me → to-prd → to-issues → tdd → …).
-->
<script setup lang="ts">
const L = 1720, H = 560
const caseY = 140, caseH = 400
const jeu = 8
const boucleY = 40

const etroite = 192
const large = 360
const ecart = (L - 6 * etroite - large) / 6

const etapes = [
  { n: '1', skill: '/eds-grill-me', nom: 'Reformulation de la question scientifique', icone: 'question' },
  { n: '2', skill: '/eds-feasibility', nom: 'Faisabilité', icone: 'users' },
  { n: '3', skill: '/eds-biblio', nom: 'Revue bibliographique', icone: 'books' },
  { n: '4', skill: '/eds-protocol', nom: 'Écriture du protocole', icone: 'protocole' },
  { n: '5', skill: '/eds-to-tasks', nom: 'Décomposition en tâches', icone: 'taches', sous: [
    { n: '5a', nom: 'Extraction' },
    { n: '5b', nom: 'Transformation' },
    { n: '5c', nom: 'Analyse des données' },
  ] },
  { n: '6', skill: '/eds-results', nom: 'Interprétation des résultats', icone: 'interpretation' },
  { n: '7', skill: '/eds-review', nom: 'Revue générale', icone: 'revue' },
]

let x = 0
const cases = etapes.map(e => {
  const l = e.sous ? large : etroite
  const c = { ...e, x, l }
  x += l + ecart
  return c
})

const fleches = cases.slice(0, -1).map((c, i) => ({
  x1: c.x + c.l + jeu,
  x2: cases[i + 1].x - jeu,
}))

const premiere = cases[0]
const derniere = cases[cases.length - 1]
const xDepart = derniere.x + derniere.l / 2
const xArrivee = premiere.x + premiere.l / 2
const boucle = `M${xDepart} ${caseY - jeu} V${boucleY} H${xArrivee} V${caseY - jeu}`
</script>

<template>
  <div class="schema-prompts" :style="{ width: `${L}px`, height: `${H}px` }">
    <svg class="liens" :viewBox="`0 0 ${L} ${H}`" :width="L" :height="H" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="prompts-pointe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0 1L10 5L0 9z" fill="var(--eds-prune)" />
        </marker>
      </defs>
      <path :d="boucle" class="lien" fill="none" marker-end="url(#prompts-pointe)" />
      <rect :x="L / 2 - 160" :y="boucleY - 22" width="320" height="44" fill="var(--eds-fond, #fff)" />
      <text :x="L / 2" :y="boucleY" class="boucle-texte">Boucle : on recommence</text>
    </svg>

    <carbon-chevron-right
      v-for="(f, i) in fleches" :key="`chevron-${i}`"
      class="chevron"
      :style="{ left: `${(f.x1 + f.x2) / 2 - 22}px`, top: `${caseY + caseH / 2 - 22}px` }"
    />

    <div
      v-for="c in cases" :key="c.n"
      class="case" :class="{ large: c.sous }"
      :style="{ left: `${c.x}px`, top: `${caseY}px`, width: `${c.l}px`, height: `${caseH}px` }"
    >
      <p class="etape">Étape {{ c.n }}</p>
      <ph-question v-if="c.icone === 'question'" class="case-icone" />
      <ph-users-three v-else-if="c.icone === 'users'" class="case-icone" />
      <ph-books v-else-if="c.icone === 'books'" class="case-icone" />
      <ph-file-text v-else-if="c.icone === 'protocole'" class="case-icone" />
      <ph-list-checks v-else-if="c.icone === 'taches'" class="case-icone" />
      <ph-lightbulb v-else-if="c.icone === 'interpretation'" class="case-icone" />
      <ph-seal-check v-else-if="c.icone === 'revue'" class="case-icone" />
      <div class="corps">
        <p class="case-nom">{{ c.nom }}</p>
        <div v-if="c.sous" class="sous-etapes">
          <div v-for="s in c.sous" :key="s.n" class="sous-etape">
            <span class="sous-n">{{ s.n }}</span>{{ s.nom }}
          </div>
        </div>
      </div>
      <p class="skill">{{ c.skill }}</p>
    </div>
  </div>
</template>

<style scoped>
.schema-prompts {
  position: relative;
  margin-top: 16px;
  font-family: 'Open Sans', sans-serif;
}

.liens {
  position: absolute;
  inset: 0;
  overflow: visible;
}
.lien {
  stroke: var(--eds-prune);
  stroke-width: 2.5;
}
.chevron {
  position: absolute;
  width: 44px;
  height: 44px;
  color: var(--eds-violet-clair);
}
.boucle-texte {
  dominant-baseline: central;
  font-size: 24px;
  font-weight: 600;
  text-anchor: middle;
  fill: var(--eds-gris);
}

.case {
  position: absolute;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  padding: 48px 10px 28px;
  border: 1px solid var(--eds-bordure);
  border-radius: 8px;
  background: var(--eds-carte);
  box-shadow: var(--eds-ombre);
  text-align: center;
}
.etape {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--eds-accent);
}
.case-icone {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  color: var(--eds-accent);
}
.corps {
  flex: 1;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.case-nom {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.25;
  color: var(--eds-titre);
}
.skill {
  margin: 0;
  padding: 4px 8px;
  border-radius: var(--eds-rayon-chip);
  background: var(--eds-violet-pale);
  font-family: 'IBM Plex Mono', monospace;
  font-size: 17px;
  font-weight: 600;
  color: var(--eds-mono);
  white-space: nowrap;
}

.sous-etapes {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
}
.sous-etape {
  padding: 6px 14px;
  border: 1px solid var(--eds-bordure);
  border-radius: 6px;
  font-size: 21px;
  color: var(--eds-texte);
  text-align: left;
}
.sous-n {
  display: inline-block;
  width: 44px;
  font-family: 'IBM Plex Mono', monospace;
  font-weight: 600;
  color: var(--eds-mono);
}
</style>
