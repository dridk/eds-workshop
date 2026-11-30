<!--
  Schéma en étoile.
  Gauche : une table de faits générique (4 clés de jointure + données).
  Droite : plusieurs tables de faits qui gravitent autour des 4 clés communes.
-->
<script setup lang="ts">
// etape 0 : schéma complet ; 1 : ipp + iep (Qui ?) ; 2 : date (Quand ?) ; 3 : uf (Où ?) ; 4 : data (Quoi ?)
const props = withDefaults(defineProps<{ etape?: number }>(), { etape: 0 })

const L = 1720, H = 530

// Table de faits (gauche)
const faitL = 460
const fait = { x: 0, y: 10, entete: 72 }
const pasLigne = 56
const champs = [
  { cle: 'ipp', exemple: '123456', estCle: true, groupe: 1 },
  { cle: 'iep', exemple: '90017', estCle: true, groupe: 1 },
  { cle: 'date', exemple: '2026-11-23', estCle: true, groupe: 2 },
  { cle: 'uf', exemple: '2304', estCle: true, groupe: 3 },
  { cle: 'data1', exemple: '…', estCle: false, groupe: 4 },
  { cle: 'data2', exemple: '…', estCle: false, groupe: 4 },
  { cle: 'data3', exemple: '…', estCle: false, groupe: 4 },
].map((ch, i) => ({ ...ch, y: fait.y + fait.entete + 36 + i * pasLigne }))
const faitH = fait.entete + 36 + champs.length * pasLigne - 12

// Focus progressif sur les clés : un cadre et une question par groupe
const questions = [
  { groupe: 1, texte: 'Qui ?' },
  { groupe: 2, texte: 'Quand ?' },
  { groupe: 3, texte: 'Où ?' },
  { groupe: 4, texte: 'Quoi ?' },
].map(q => {
  const lignes = champs.filter(ch => ch.groupe === q.groupe)
  const y1 = lignes[0].y - pasLigne / 2 + 2
  const y2 = lignes[lignes.length - 1].y + pasLigne / 2 - 2
  return { ...q, y1, y2, ym: (y1 + y2) / 2 }
})
const cadreX = fait.x + 12, cadreL = faitL - 24
const questionX = fait.x + faitL + 28

// Clés communes (centre de la constellation)
const cx = 1190, cy = 265
const cleL = 320, cleH = 170
const cles = ['ipp', 'iep', 'date', 'uf'].map((cle, i) => ({
  cle,
  x: cx + (i % 2 === 0 ? -1 : 1) * 70,
  y: cy + (i < 2 ? -32 : 32),
}))

// Tables qui gravitent autour
const tabL = 270, tabH = 96
const rx = 400, ry = 190
const tables = [
  { nom: 'Biologie', code: 'LOINC' },
  { nom: 'Anapath', code: 'ADICAP' },
  { nom: 'Pharmacie', code: 'ATC' },
  { nom: 'Diagnostic', code: 'CIM-10' },
  { nom: 'Acte', code: 'CCAM' },
].map((t, i) => {
  const a = (-90 + i * 72) * Math.PI / 180
  const tx = cx + rx * Math.cos(a), ty = cy + ry * Math.sin(a)
  return { ...t, tx, ty, x: tx - tabL / 2, y: ty - tabH / 2 }
})
</script>

<template>
  <div class="schema-etoile" :class="{ 'focus-cles': props.etape > 0 }">
    <svg :viewBox="`0 0 ${L} ${H}`" xmlns="http://www.w3.org/2000/svg">
      <!-- Table de faits générique -->
      <rect class="boite" :x="fait.x" :y="fait.y" :width="faitL" :height="faitH" rx="6" />
      <rect class="entete" :x="fait.x" :y="fait.y" :width="faitL" :height="fait.entete" rx="6" />
      <rect class="entete" :x="fait.x" :y="fait.y + fait.entete - 8" :width="faitL" height="8" />
      <text :x="fait.x + faitL / 2" :y="fait.y + fait.entete / 2" class="entete-titre" text-anchor="middle" dominant-baseline="central">Table de faits</text>
      <rect v-for="q in questions" :key="`c-${q.groupe}`" class="cadre-cle" :class="{ actif: props.etape === q.groupe, donnee: q.groupe === 4 }"
        :x="cadreX" :y="q.y1" :width="cadreL" :height="q.y2 - q.y1" rx="6" />
      <g v-for="ch in champs" :key="ch.cle" class="ligne-champ"
        :class="{ estompe: props.etape > 0 && ch.groupe > props.etape }">
        <text :x="fait.x + 32" :y="ch.y" class="champ" :class="{ cle: ch.estCle }" dominant-baseline="central">{{ ch.cle }}</text>
        <text :x="fait.x + faitL - 32" :y="ch.y" class="exemple" text-anchor="end" dominant-baseline="central">{{ ch.exemple }}</text>
      </g>

      <!-- Questions associées aux clés -->
      <g v-for="q in questions" :key="`q-${q.groupe}`" class="question"
        :class="{ visible: props.etape >= q.groupe, actif: props.etape === q.groupe, donnee: q.groupe === 4 }">
        <path class="accolade" :d="`M ${questionX} ${q.y1 + 6} h 12 V ${q.y2 - 6} h -12`" />
        <text :x="questionX + 32" :y="q.ym" class="question-texte" dominant-baseline="central">{{ q.texte }}</text>
      </g>

      <!-- Constellation -->
      <g class="constellation">
      <line v-for="t in tables" :key="`l-${t.nom}`" class="lien" :x1="cx" :y1="cy" :x2="t.tx" :y2="t.ty" />

      <rect class="boite" :x="cx - cleL / 2" :y="cy - cleH / 2" :width="cleL" :height="cleH" rx="6" />
      <text v-for="k in cles" :key="k.cle" :x="k.x" :y="k.y" class="champ cle" text-anchor="middle" dominant-baseline="central">{{ k.cle }}</text>

      <g v-for="t in tables" :key="t.nom">
        <rect class="boite" :x="t.x" :y="t.y" :width="tabL" :height="tabH" rx="6" />
        <text :x="t.tx" :y="t.y + 36" class="table-nom" text-anchor="middle" dominant-baseline="central">{{ t.nom }}</text>
        <text :x="t.tx" :y="t.y + 70" class="exemple" text-anchor="middle" dominant-baseline="central">{{ t.code }}</text>
      </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.schema-etoile {
  margin-top: 24px;
}
svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.ligne-champ,
.constellation {
  transition: opacity 0.4s ease;
}
.focus-cles .constellation,
.ligne-champ.estompe {
  opacity: 0.2;
}
.cadre-cle {
  fill: var(--eds-accent);
  fill-opacity: 0;
  stroke: var(--eds-accent);
  stroke-width: 3;
  stroke-opacity: 0;
  transition: fill-opacity 0.4s ease, stroke-opacity 0.4s ease;
}
.cadre-cle.actif {
  fill-opacity: 0.08;
  stroke-opacity: 1;
}
.question {
  opacity: 0;
  transition: opacity 0.4s ease;
}
.question.visible {
  opacity: 0.45;
}
.question.actif {
  opacity: 1;
}
.accolade {
  fill: none;
  stroke: var(--eds-accent);
  stroke-width: 3;
}
.question-texte {
  font-size: 34px;
  font-weight: 800;
  fill: var(--eds-accent);
}
/* Quoi ? : les données elles-mêmes, pas une clé de jointure */
.cadre-cle.donnee {
  fill: var(--eds-violet);
  stroke: var(--eds-violet);
}
.question.donnee .accolade {
  stroke: var(--eds-violet);
}
.question.donnee .question-texte {
  fill: var(--eds-violet);
}

.lien {
  stroke: var(--eds-violet-clair);
  stroke-width: 2;
}

.boite {
  fill: var(--eds-carte);
  stroke: var(--eds-bordure);
  stroke-width: 2;
}
.entete {
  fill: var(--eds-prune);
}
.entete-titre {
  font-size: 32px;
  font-weight: 800;
  fill: #ffffff;
}
.champ {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 28px;
  font-weight: 600;
  fill: var(--eds-prune);
}
.champ.cle {
  fill: var(--eds-accent);
}
.exemple {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 24px;
  fill: var(--eds-gris);
}
.table-nom {
  font-size: 30px;
  font-weight: 800;
  fill: var(--eds-prune);
}
</style>
