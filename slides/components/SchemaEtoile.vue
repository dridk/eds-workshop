<!--
  Schéma en étoile.
  Gauche : une table de faits générique (4 clés de jointure + données).
  Droite : plusieurs tables de faits qui gravitent autour des 4 clés communes.
-->
<script setup lang="ts">
const L = 1720, H = 530

// Table de faits (gauche)
const faitL = 460
const fait = { x: 0, y: 10, entete: 72 }
const pasLigne = 56
const champs = [
  { cle: 'ipp', exemple: '123456', estCle: true },
  { cle: 'iep', exemple: '90017', estCle: true },
  { cle: 'date', exemple: '2026-11-23', estCle: true },
  { cle: 'uf', exemple: '2304', estCle: true },
  { cle: 'data1', exemple: '…', estCle: false },
  { cle: 'data2', exemple: '…', estCle: false },
  { cle: 'data3', exemple: '…', estCle: false },
].map((ch, i) => ({ ...ch, y: fait.y + fait.entete + 36 + i * pasLigne }))
const faitH = fait.entete + 36 + champs.length * pasLigne - 12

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
  <div class="schema-etoile">
    <svg :viewBox="`0 0 ${L} ${H}`" xmlns="http://www.w3.org/2000/svg">
      <!-- Table de faits générique -->
      <rect class="boite" :x="fait.x" :y="fait.y" :width="faitL" :height="faitH" rx="6" />
      <rect class="entete" :x="fait.x" :y="fait.y" :width="faitL" :height="fait.entete" rx="6" />
      <rect class="entete" :x="fait.x" :y="fait.y + fait.entete - 8" :width="faitL" height="8" />
      <text :x="fait.x + faitL / 2" :y="fait.y + fait.entete / 2" class="entete-titre" text-anchor="middle" dominant-baseline="central">Table de faits</text>
      <g v-for="ch in champs" :key="ch.cle">
        <text :x="fait.x + 32" :y="ch.y" class="champ" :class="{ cle: ch.estCle }" dominant-baseline="central">{{ ch.cle }}</text>
        <text :x="fait.x + faitL - 32" :y="ch.y" class="exemple" text-anchor="end" dominant-baseline="central">{{ ch.exemple }}</text>
      </g>

      <!-- Constellation -->
      <line v-for="t in tables" :key="`l-${t.nom}`" class="lien" :x1="cx" :y1="cy" :x2="t.tx" :y2="t.ty" />

      <rect class="boite" :x="cx - cleL / 2" :y="cy - cleH / 2" :width="cleL" :height="cleH" rx="6" />
      <text v-for="k in cles" :key="k.cle" :x="k.x" :y="k.y" class="champ cle" text-anchor="middle" dominant-baseline="central">{{ k.cle }}</text>

      <g v-for="t in tables" :key="t.nom">
        <rect class="boite" :x="t.x" :y="t.y" :width="tabL" :height="tabH" rx="6" />
        <text :x="t.tx" :y="t.y + 36" class="table-nom" text-anchor="middle" dominant-baseline="central">{{ t.nom }}</text>
        <text :x="t.tx" :y="t.y + 70" class="exemple" text-anchor="middle" dominant-baseline="central">{{ t.code }}</text>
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

.lien {
  stroke: var(--eds-bleu-clair);
  stroke-width: 2;
}

.boite {
  fill: var(--eds-carte);
  stroke: var(--eds-bordure);
  stroke-width: 2;
}
.entete {
  fill: var(--eds-marine-fonce);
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
  fill: var(--eds-marine-fonce);
}
.champ.cle {
  fill: var(--eds-action);
}
.exemple {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 24px;
  fill: var(--eds-gris);
}
.table-nom {
  font-size: 30px;
  font-weight: 800;
  fill: var(--eds-marine-fonce);
}
</style>
