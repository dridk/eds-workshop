<!--
  Data lineage, dans l'esprit du graphe d'assets de Dagster :
  un groupe par couche (bronze, silver, gold), une carte par table, des liens courbes.
-->
<script setup lang="ts">
const L = 1720, H = 540
const groupeL = 460, groupeY = 0, enteteH = 64
const carteL = 400, carteH = 108
const pasY = 150

const groupes = [
  { nom: 'Bronze', classe: 'bronze', x: 0 },
  { nom: 'Silver', classe: 'silver', x: (L - groupeL) / 2 },
  { nom: 'Gold', classe: 'gold', x: L - groupeL },
]

const yLigne = (i: number) => enteteH + 36 + i * pasY
const tables = [
  { nom: 'bio_brut', desc: 'Résultats de biologie', groupe: 0, ligne: 0 },
  { nom: 'sejours_brut', desc: 'Séjours et mouvements', groupe: 0, ligne: 1 },
  { nom: 'pmsi_brut', desc: 'Diagnostics CIM-10', groupe: 0, ligne: 2 },
  { nom: 'measurement', desc: 'Biologie codée en LOINC', groupe: 1, ligne: 0 },
  { nom: 'visit_occurrence', desc: 'Visites OMOP', groupe: 1, ligne: 1 },
  { nom: 'condition_occurrence', desc: 'Diagnostics en SNOMED', groupe: 1, ligne: 2 },
  { nom: 'dataset_diabete', desc: 'Jeu de données d’étude', groupe: 2, ligne: 1 },
].map(t => ({
  ...t,
  x: groupes[t.groupe].x + (groupeL - carteL) / 2,
  y: yLigne(t.ligne),
}))

const parNom = Object.fromEntries(tables.map(t => [t.nom, t]))

const liens = [
  ['bio_brut', 'measurement'],
  ['sejours_brut', 'visit_occurrence'],
  ['sejours_brut', 'condition_occurrence'],
  ['pmsi_brut', 'condition_occurrence'],
  ['measurement', 'dataset_diabete'],
  ['visit_occurrence', 'dataset_diabete'],
  ['condition_occurrence', 'dataset_diabete'],
].map(([de, vers]) => {
  const a = parNom[de], b = parNom[vers]
  const x1 = a.x + carteL, y1 = a.y + carteH / 2
  const x2 = b.x - 4, y2 = b.y + carteH / 2
  const dx = (x2 - x1) / 2
  return { cle: `${de}-${vers}`, d: `M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}` }
})
</script>

<template>
  <div class="schema-lineage" :style="{ width: `${L}px`, height: `${H}px` }">
    <div
      v-for="g in groupes"
      :key="g.nom"
      class="groupe"
      :style="{ left: `${g.x}px`, top: `${groupeY}px`, width: `${groupeL}px`, height: `${H}px` }"
    >
      <p class="groupe-nom" :class="g.classe"><ph-medal-fill class="groupe-medaille" />{{ g.nom }}</p>
    </div>

    <svg class="liens" :viewBox="`0 0 ${L} ${H}`" :width="L" :height="H" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="lineage-pointe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0 1L10 5L0 9z" fill="var(--eds-violet)" />
        </marker>
      </defs>
      <path v-for="l in liens" :key="l.cle" :d="l.d" class="lien" marker-end="url(#lineage-pointe)" />
    </svg>

    <div
      v-for="t in tables"
      :key="t.nom"
      class="asset"
      :style="{ left: `${t.x}px`, top: `${t.y}px`, width: `${carteL}px`, height: `${carteH}px` }"
    >
      <p class="asset-nom"><ph-table class="asset-icone" />{{ t.nom }}</p>
      <p class="asset-desc">{{ t.desc }}</p>
    </div>
  </div>
</template>

<style scoped>
.schema-lineage {
  position: relative;
  margin-top: 24px;
}

.groupe {
  position: absolute;
  border-radius: 10px;
  background: var(--eds-violet-pale);
}
.groupe-nom {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 18px 24px 0;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.groupe-medaille {
  width: 30px;
  height: 30px;
}
.groupe-nom.bronze { color: #a86b3c; }
.groupe-nom.silver { color: #8f99a5; }
.groupe-nom.gold { color: #c09a2a; }

.liens {
  position: absolute;
  inset: 0;
  overflow: visible;
}
.lien {
  fill: none;
  stroke: var(--eds-violet);
  stroke-width: 2.5;
}

.asset {
  position: absolute;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding: 0 24px;
  border: 1px solid var(--eds-bordure);
  border-radius: 8px;
  background: var(--eds-carte);
  box-shadow: var(--eds-ombre);
}
.asset-nom {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 26px;
  font-weight: 600;
  color: var(--eds-titre);
}
.asset-icone {
  flex: none;
  width: 26px;
  height: 26px;
  color: var(--eds-accent);
}
.asset-desc {
  margin: 0;
  font-size: 22px;
  color: var(--eds-gris);
}
</style>
