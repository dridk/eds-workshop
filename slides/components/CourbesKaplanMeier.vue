<!--
  Deux courbes de Kaplan-Meier fictives (groupe A, groupe B), avec censures
  et nombre de sujets à risque. Les marches suivent exp(-λt) à des temps pseudo-aléatoires fixes.
-->
<script setup lang="ts">
const gauche = 150
const droite = 1010
const haut = 30
const bas = 430
const duree = 60
const x = (t: number) => gauche + t / duree * (droite - gauche)
const y = (s: number) => bas - s * (bas - haut)

function marches(lambda: number, graine: number) {
  let etat = graine
  const hasard = () => (etat = (etat * 16807) % 2147483647) / 2147483647
  const points: [number, number][] = [[0, 1]]
  let t = 0
  while (true) {
    t += 0.6 + hasard() * 2.4
    if (t >= duree) break
    points.push([t, Math.exp(-lambda * t)])
  }
  let d = `M${x(0)} ${y(1)}`
  for (let i = 1; i < points.length; i++) d += `H${x(points[i][0])}V${y(points[i][1])}`
  d += `H${x(duree)}`
  const niveau = (u: number) => points.filter(p => p[0] <= u).at(-1)![1]
  const censures = [7, 15, 22, 31, 38, 46, 53].map(u => u + hasard() * 2).map(u => [x(u), y(niveau(u))])
  return { d, censures }
}

const groupes = [
  { nom: 'Groupe A', classe: 'a', ...marches(0.018, 42), risque: [9000, 7020, 5410, 4130, 3090, 2260] },
  { nom: 'Groupe B', classe: 'b', ...marches(0.035, 7), risque: [6000, 3820, 2390, 1480, 900, 540] },
]
const mois = [0, 12, 24, 36, 48, 60]
const pourcents = [0, 0.25, 0.5, 0.75, 1]
const nombre = (n: number) => n.toLocaleString('fr-FR').replace(/ /g, ' ')
</script>

<template>
  <svg class="courbes-km" viewBox="0 0 1040 650" width="1040" height="650">
    <g v-for="p in pourcents" :key="p">
      <line :x1="gauche" :y1="y(p)" :x2="droite" :y2="y(p)" class="grille" />
      <text :x="gauche - 16" :y="y(p) + 8" class="graduation fin">{{ p * 100 }} %</text>
    </g>
    <g v-for="m in mois" :key="m">
      <text :x="x(m)" :y="bas + 40" class="graduation">{{ m }}</text>
    </g>
    <text :x="(gauche + droite) / 2" :y="bas + 80" class="titre-axe">Mois depuis l’inclusion</text>
    <text :transform="`translate(26 ${(haut + bas) / 2}) rotate(-90)`" class="titre-axe">Survie sans événement</text>

    <g v-for="g in groupes" :key="g.nom" :class="g.classe">
      <path :d="g.d" class="courbe" />
      <line v-for="([cx, cy], i) in g.censures" :key="i" :x1="cx" :y1="cy - 10" :x2="cx" :y2="cy + 10" class="censure" />
    </g>
    <text :x="droite - 8" :y="y(0.34) - 22" class="nom a">Groupe A</text>
    <text :x="droite - 8" :y="y(0.12) - 22" class="nom b">Groupe B</text>

    <text :x="gauche" :y="bas + 136" class="libelle-risque">Sujets à risque</text>
    <g v-for="(g, j) in groupes" :key="`r-${g.nom}`">
      <text :x="gauche - 80" :y="bas + 176 + j * 38" :class="['graduation', 'fin', 'nom-court', g.classe]">{{ g.classe.toUpperCase() }}</text>
      <text v-for="(n, i) in g.risque" :key="i" :x="x(mois[i])" :y="bas + 176 + j * 38" class="graduation">{{ nombre(n) }}</text>
    </g>
  </svg>
</template>

<style scoped>
.courbes-km {
  display: block;
  font-family: 'Manrope', sans-serif;
  --km-a: var(--eds-marine-fonce);
  --km-b: var(--eds-bleu-ciel);
}
.grille {
  stroke: var(--eds-bordure);
  stroke-width: 2;
}
.graduation {
  font-size: 24px;
  text-anchor: middle;
  fill: var(--eds-gris);
}
.graduation.fin { text-anchor: end; }
.titre-axe {
  font-size: 24px;
  font-weight: 700;
  text-anchor: middle;
  fill: var(--eds-texte);
}
.courbe {
  fill: none;
  stroke-width: 5;
  stroke-linejoin: miter;
}
.censure { stroke-width: 3; }
.a .courbe, .a .censure { stroke: var(--km-a); }
.b .courbe, .b .censure { stroke: var(--km-b); }
.nom {
  font-size: 28px;
  font-weight: 800;
  text-anchor: end;
}
.nom.a, .nom-court.a { fill: var(--km-a); font-weight: 800; }
.nom.b, .nom-court.b { fill: var(--km-b); font-weight: 800; }
.libelle-risque {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  fill: var(--eds-gris);
}
</style>
