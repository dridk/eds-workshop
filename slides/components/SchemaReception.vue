<!--
  Deux façons de recevoir les données, côte à côte.
  Push : l'EAI envoie à l'EDS un flux continu de messages.
  Pull : l'EDS envoie une requête à chaque base, qui lui renvoie un lot de lignes.
-->
<script setup lang="ts">
const L = 820, H = 470
const jeu = 16

// Push : EAI à gauche, EDS à droite, sur la même ligne.
const caseL = 220, caseH = 220
const eai = { x: 30, y: (H - caseH) / 2 }
const edsPush = { x: L - 30 - caseL, y: (H - caseH) / 2 }
const pushX1 = eai.x + caseL + jeu
const pushX2 = edsPush.x - jeu
const pushY = H / 2
const messages = [0, 1, 2, 3, 4]

// Pull : trois bases à gauche, l'EDS à droite.
const baseL = 220, baseH = 120, ry = 18
const bases = ['DPI', 'SIL', 'PMSI'].map((nom, i) => {
  const y = 15 + i * (baseH + 42)
  return { nom, x: 30, y, milieu: y + baseH / 2 + ry / 2 }
})
const edsPull = { x: L - 30 - caseL, y: (H - caseH) / 2 }

function cylindre(b: { x: number, y: number }) {
  return `M${b.x} ${b.y + ry} v${baseH - 2 * ry} a${baseL / 2} ${ry} 0 0 0 ${baseL} 0 v${-(baseH - 2 * ry)}`
}

const liens = bases.map((b, i) => {
  const x1 = b.x + baseL + jeu, y1 = b.milieu
  const x2 = edsPull.x - jeu, y2 = edsPull.y + caseH / 2 + (i - 1) * 60
  return { ...b, x1, y1, x2, y2 }
})

// Un lot = une file de messages (les mêmes points que côté Push), alignée sur le lien.
function file(l: typeof liens[number]) {
  const lg = Math.hypot(l.x2 - l.x1, l.y2 - l.y1)
  const ux = (l.x2 - l.x1) / lg, uy = (l.y2 - l.y1) / lg
  return [-2, -1, 0, 1, 2].map(k => [k * 30 * ux, k * 30 * uy])
}

// Les formes en mouvement s'arrêtent à 75 px des bords, pour ne pas mordre les cases.
function trajet(l: typeof liens[number], i: number) {
  const pente = (l.y2 - l.y1) / (l.x2 - l.x1)
  return {
    '--x1': `${l.x1 + 75}px`, '--y1': `${l.y1 + pente * 75}px`,
    '--x2': `${l.x2 - 75}px`, '--y2': `${l.y2 - pente * 75}px`,
    'animation-delay': `${i * 3}s`,
  }
}
</script>

<template>
  <div class="schema-reception">
    <div class="panneau">
      <p class="libelle">Push : l’EAI envoie</p>
      <svg :viewBox="`0 0 ${L} ${H}`" xmlns="http://www.w3.org/2000/svg">
        <line class="lien" :x1="pushX1" :y1="pushY" :x2="pushX2" :y2="pushY" />
        <rect class="emetteur" :x="eai.x" :y="eai.y" :width="caseL" :height="caseH" rx="6" />
        <text :x="eai.x + caseL / 2" :y="pushY" class="nom clair" text-anchor="middle" dominant-baseline="central">EAI</text>
        <rect class="eds" :x="edsPush.x" :y="edsPush.y" :width="caseL" :height="caseH" rx="6" />
        <text :x="edsPush.x + caseL / 2" :y="pushY" class="nom" text-anchor="middle" dominant-baseline="central">EDS</text>
        <circle
          v-for="i in messages" :key="i" class="message" r="12"
          :style="{ '--x1': `${pushX1}px`, '--x2': `${pushX2}px`, '--y': `${pushY}px`, 'animation-delay': `${i * 0.5}s` }"
        />
      </svg>
      <p class="legende-schema">L’EAI <b>envoie</b> chaque message, au fil de l’eau.</p>
    </div>

    <div class="panneau">
      <p class="libelle">Pull : l’EDS interroge</p>
      <svg :viewBox="`0 0 ${L} ${H}`" xmlns="http://www.w3.org/2000/svg">
        <g v-for="(l, i) in liens" :key="l.nom">
          <line class="lien" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" />
          <path class="base" :d="cylindre(l)" />
          <ellipse class="base" :cx="l.x + baseL / 2" :cy="l.y + ry" :rx="baseL / 2" :ry="ry" />
          <text :x="l.x + baseL / 2" :y="l.milieu" class="nom petit" text-anchor="middle" dominant-baseline="central">{{ l.nom }}</text>

          <g class="requete" :style="trajet(l, i)">
            <rect x="-38" y="-17" width="76" height="34" rx="4" />
            <text x="0" y="1" text-anchor="middle" dominant-baseline="central">SQL</text>
          </g>
          <g class="lot" :style="trajet(l, i)">
            <circle v-for="([dx, dy], k) in file(l)" :key="k" :cx="dx" :cy="dy" r="12" />
          </g>
        </g>
        <rect class="eds" :x="edsPull.x" :y="edsPull.y" :width="caseL" :height="caseH" rx="6" />
        <text :x="edsPull.x + caseL / 2" :y="H / 2" class="nom" text-anchor="middle" dominant-baseline="central">EDS</text>
      </svg>
      <p class="legende-schema">L’EDS <b>interroge</b> chaque base et récupère des batch de données.</p>
    </div>
  </div>
</template>

<style scoped>
.schema-reception {
  --cycle-push: 2.5s;
  --cycle-pull: 9s;
  margin-top: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
}
svg {
  display: block;
  width: 100%;
  overflow: visible;
}
.legende-schema {
  margin-top: 24px;
  text-align: center;
  color: var(--eds-gris);
}
.legende-schema b {
  color: var(--eds-marine-fonce);
}

.lien {
  stroke: var(--eds-bleu-clair);
  stroke-width: 2;
}
.emetteur {
  fill: var(--eds-marine-fonce);
}
.eds,
.base {
  fill: var(--eds-carte);
  stroke: var(--eds-bordure);
  stroke-width: 2;
}
.nom {
  font-size: 48px;
  font-weight: 800;
  fill: var(--eds-marine-fonce);
}
.nom.clair {
  fill: #ffffff;
}
.nom.petit {
  font-size: 32px;
  font-weight: 700;
}

.message,
.requete,
.lot {
  opacity: 0;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}
.message {
  fill: var(--eds-action);
  stroke: #ffffff;
  stroke-width: 3;
  animation-name: push;
  animation-duration: var(--cycle-push);
}
.requete {
  animation-name: requete;
  animation-duration: var(--cycle-pull);
}
.requete rect {
  fill: var(--eds-carte);
  stroke: var(--eds-action);
  stroke-width: 2;
}
.requete text {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 20px;
  font-weight: 600;
  fill: var(--eds-action);
}
.lot {
  animation-name: lot;
  animation-duration: var(--cycle-pull);
}
.lot circle {
  fill: var(--eds-action);
  stroke: #ffffff;
  stroke-width: 3;
}

@keyframes push {
  0% { transform: translate(var(--x1), var(--y)); opacity: 0; }
  6% { opacity: 1; }
  90% { transform: translate(var(--x2), var(--y)); opacity: 1; }
  100% { transform: translate(var(--x2), var(--y)); opacity: 0; }
}

/* Les bases sont interrogées l'une après l'autre : chacune a un tiers du cycle.
   Dans son tiers, la requête part de l'EDS (0–13 %), puis la base renvoie son lot (16–31 %). */
@keyframes requete {
  0% { transform: translate(var(--x2), var(--y2)); opacity: 0; }
  1% { opacity: 1; }
  12% { transform: translate(var(--x1), var(--y1)); opacity: 1; }
  13%, 100% { transform: translate(var(--x1), var(--y1)); opacity: 0; }
}
@keyframes lot {
  0%, 15% { transform: translate(var(--x1), var(--y1)); opacity: 0; }
  16% { opacity: 1; }
  30% { transform: translate(var(--x2), var(--y2)); opacity: 1; }
  31%, 100% { transform: translate(var(--x2), var(--y2)); opacity: 0; }
}
</style>
