<!--
  Cohorte historique : des patients inclus dans le passé, suivis jusqu'à un événement
  ou jusqu'à la censure (fin du suivi ou perdu de vue).
  `etape` : 0 = frise et période d'inclusion, 1 = + inclusions, 2 = + suivi et événements.
-->
<script setup lang="ts">
withDefaults(defineProps<{ etape?: number }>(), { etape: 2 })

const debut = 2013
const fin = 2026
const gauche = 190
const droite = 1660
const x = (annee: number) => gauche + (annee - debut) / (fin - debut) * (droite - gauche)

const patients = [
  { inclusion: 2015.3, sortie: 2019.1, evenement: true },
  { inclusion: 2015.9, sortie: 2026, evenement: false },
  { inclusion: 2016.6, sortie: 2018.2, evenement: true },
  { inclusion: 2017.2, sortie: 2022.5, evenement: false },
  { inclusion: 2018.0, sortie: 2023.4, evenement: true },
  { inclusion: 2018.8, sortie: 2026, evenement: false },
  { inclusion: 2019.6, sortie: 2021.0, evenement: true },
]
const y = (i: number) => 120 + i * 54
const axe = 520
const annees = [2013, 2015, 2017, 2019, 2021, 2023, 2026]
</script>

<template>
  <svg class="schema-cohorte" viewBox="0 0 1720 580" width="1720" height="580">
    <rect :x="x(2015)" y="40" :width="x(2020) - x(2015)" :height="axe - 40" class="periode" />
    <text :x="(x(2015) + x(2020)) / 2" y="80" class="periode-titre">Période d’inclusion</text>

    <line :x1="x(2026)" y1="40" :x2="x(2026)" :y2="axe" class="aujourdhui" />
    <text :x="x(2026)" y="28" class="aujourdhui-titre">Aujourd’hui</text>

    <g v-for="(p, i) in patients" :key="i">
      <text :x="gauche - 30" :y="y(i) + 9" class="patient">Patient {{ i + 1 }}</text>
      <g :class="['suivi', { cache: etape < 2 }]">
        <line :x1="x(p.inclusion)" :y1="y(i)" :x2="x(p.sortie)" :y2="y(i)" class="trait" />
        <circle v-if="p.evenement" :cx="x(p.sortie)" :cy="y(i)" r="13" class="evenement" />
        <line v-else :x1="x(p.sortie)" :y1="y(i) - 16" :x2="x(p.sortie)" :y2="y(i) + 16" class="censure" />
      </g>
      <circle :cx="x(p.inclusion)" :cy="y(i)" r="11" :class="['inclusion', { cache: etape < 1 }]" />
    </g>

    <line :x1="gauche" :y1="axe" :x2="droite + 30" :y2="axe" class="axe" />
    <path :d="`M${droite + 30} ${axe - 9} l16 9 -16 9z`" class="axe-pointe" />
    <g v-for="a in annees" :key="a">
      <line :x1="x(a)" :y1="axe" :x2="x(a)" :y2="axe + 12" class="axe" />
      <text :x="x(a)" :y="axe + 48" class="annee">{{ a }}</text>
    </g>
  </svg>
</template>

<style scoped>
.schema-cohorte {
  display: block;
  font-family: 'Manrope', sans-serif;
}
.periode { fill: var(--eds-bleu-pale); }
.periode-titre {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-anchor: middle;
  fill: var(--eds-action);
}
.aujourdhui {
  stroke: var(--eds-gris);
  stroke-width: 2;
  stroke-dasharray: 8 8;
}
.aujourdhui-titre {
  font-size: 24px;
  font-weight: 700;
  text-anchor: middle;
  fill: var(--eds-gris);
}
.patient {
  font-size: 26px;
  font-weight: 600;
  text-anchor: end;
  fill: var(--eds-texte);
}
.trait {
  stroke: var(--eds-bleu-moyen);
  stroke-width: 6;
}
.inclusion {
  fill: #ffffff;
  stroke: var(--eds-bleu-moyen);
  stroke-width: 5;
}
.evenement { fill: var(--eds-marine-fonce); }
.censure {
  stroke: var(--eds-marine-fonce);
  stroke-width: 5;
}
.axe {
  stroke: var(--eds-bleu-clair);
  stroke-width: 2;
}
.axe-pointe { fill: var(--eds-bleu-clair); }
.annee {
  font-size: 24px;
  text-anchor: middle;
  fill: var(--eds-gris);
}
.suivi,
.inclusion {
  transition: opacity 0.35s ease;
}
.cache { opacity: 0; }
</style>
