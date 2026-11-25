<!--
  Data lineage : chaque table est produite à partir d'autres tables.
  `etape` : 0 = bronze seul, 1 = + silver, 2 = + gold. Un point parcourt en boucle chaque lien visible.
-->
<script setup lang="ts">
withDefaults(defineProps<{ etape?: number }>(), { etape: 2 })

const L = 1720, H = 520
const jeu = 14
const caseL = 420, caseH = 96

const couches = [
  { nom: 'Bronze', teinte: '#a86b3c', x: 40 },
  { nom: 'Silver', teinte: '#8f99a5', x: (L - caseL) / 2 },
  { nom: 'Gold', teinte: '#c09a2a', x: L - 40 - caseL },
]

const yLigne = (i: number) => 90 + i * 150
const tables = [
  { nom: 'bio_brut', couche: 0, ligne: 0 },
  { nom: 'sejours_brut', couche: 0, ligne: 1 },
  { nom: 'pmsi_brut', couche: 0, ligne: 2 },
  { nom: 'measurement', couche: 1, ligne: 0 },
  { nom: 'visit_occurrence', couche: 1, ligne: 1 },
  { nom: 'condition_occurrence', couche: 1, ligne: 2 },
  { nom: 'dataset_diabete', couche: 2, ligne: 1 },
].map(t => ({ ...t, x: couches[t.couche].x, y: yLigne(t.ligne) }))

const parNom = Object.fromEntries(tables.map(t => [t.nom, t]))

const liens = [
  ['bio_brut', 'measurement'],
  ['sejours_brut', 'visit_occurrence'],
  ['pmsi_brut', 'condition_occurrence'],
  ['measurement', 'dataset_diabete'],
  ['visit_occurrence', 'dataset_diabete'],
  ['condition_occurrence', 'dataset_diabete'],
].map(([de, vers], i) => {
  const a = parNom[de], b = parNom[vers]
  return {
    cle: `${de}-${vers}`,
    couche: b.couche,
    x1: a.x + caseL + jeu, y1: a.y + caseH / 2,
    x2: b.x - jeu, y2: b.y + caseH / 2,
    retard: (i % 3) * 0.6,
  }
})

function trajet(l: typeof liens[number]) {
  return {
    '--x1': `${l.x1}px`, '--y1': `${l.y1}px`,
    '--x2': `${l.x2}px`, '--y2': `${l.y2}px`,
    'animation-delay': `${l.retard}s`,
  }
}
</script>

<template>
  <div class="schema-lineage">
    <svg :viewBox="`0 0 ${L} ${H}`" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="lineage-pointe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M0 1L10 5L0 9z" class="pointe" />
        </marker>
      </defs>

      <g v-for="(c, i) in couches" :key="c.nom" class="couche" :class="{ cache: etape < i }">
        <circle :cx="c.x + 16" :cy="30" r="14" :fill="c.teinte" />
        <text :x="c.x + 44" :y="30" class="couche-nom" dominant-baseline="central">{{ c.nom }}</text>
      </g>

      <g v-for="l in liens" :key="l.cle" class="couche" :class="{ cache: etape < l.couche }">
        <line class="lien" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" marker-end="url(#lineage-pointe)" />
        <circle v-if="etape >= l.couche" class="donnee" r="10" :style="trajet(l)" />
      </g>

      <g v-for="t in tables" :key="t.nom" class="couche" :class="{ cache: etape < t.couche }">
        <rect class="table" :x="t.x" :y="t.y" :width="caseL" :height="caseH" rx="6" />
        <text :x="t.x + caseL / 2" :y="t.y + caseH / 2" class="table-nom" text-anchor="middle" dominant-baseline="central">{{ t.nom }}</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.schema-lineage {
  margin-top: 32px;
}
svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.couche {
  transition: opacity 0.4s ease;
}
.couche.cache {
  opacity: 0;
}
.couche-nom {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  fill: var(--eds-gris);
}

.lien {
  stroke: var(--eds-bleu-clair);
  stroke-width: 2;
}
.pointe {
  fill: var(--eds-bleu-clair);
}

.table {
  fill: var(--eds-carte);
  stroke: var(--eds-bordure);
  stroke-width: 2;
  filter: drop-shadow(0 1px 3px rgba(18, 49, 77, 0.06));
}
.table-nom {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 28px;
  font-weight: 600;
  fill: var(--eds-marine-fonce);
}

.donnee {
  fill: var(--eds-action);
  stroke: #ffffff;
  stroke-width: 3;
  opacity: 0;
  animation: circule 2.4s ease-in-out infinite;
}
@keyframes circule {
  0% { transform: translate(var(--x1), var(--y1)); opacity: 0; }
  8% { opacity: 1; }
  85% { transform: translate(var(--x2), var(--y2)); opacity: 1; }
  92%, 100% { transform: translate(var(--x2), var(--y2)); opacity: 0; }
}
</style>
