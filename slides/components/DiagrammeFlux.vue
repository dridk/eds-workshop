<!--
  Diagramme de flux (type STROBE) d'une cohorte fictive :
  population éligible → exclusions → cohorte analysée → deux groupes.
-->
<template>
  <svg class="diagramme-flux" viewBox="0 0 1420 650" width="1420" height="650">
    <defs>
      <marker id="df-pointe" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto">
        <path d="M0 0L12 6 0 12z" class="pointe" />
      </marker>
    </defs>

    <!-- Population éligible -->
    <rect x="70" y="2" width="620" height="136" rx="6" class="case" />
    <text x="380" y="50" class="ligne">Patients ≥ 18 ans, diagnostic E11</text>
    <text x="380" y="86" class="ligne">premier séjour entre 2015 et 2020</text>
    <text x="380" y="122" class="effectif">n = 18 420</text>

    <!-- Exclusions -->
    <line x1="380" y1="138" x2="380" y2="338" class="lien" marker-end="url(#df-pointe)" />
    <line x1="380" y1="238" x2="796" y2="238" class="lien" marker-end="url(#df-pointe)" />
    <rect x="800" y="128" width="600" height="220" rx="6" class="case" />
    <text x="830" y="180" class="effectif gauche">Exclus : n = 3 420</text>
    <text x="830" y="232" class="ligne gauche">IRC préexistante : 2 104</text>
    <text x="830" y="274" class="ligne gauche">Aucun suivi après l’inclusion : 1 004</text>
    <text x="830" y="316" class="ligne gauche">Opposition du patient : 312</text>

    <!-- Cohorte analysée -->
    <rect x="70" y="340" width="620" height="108" rx="6" class="case forte" />
    <text x="380" y="386" class="ligne blanc">Cohorte analysée</text>
    <text x="380" y="424" class="effectif blanc">n = 15 000</text>

    <!-- Deux groupes -->
    <path d="M380 448V494M200 494H560" class="lien" fill="none" />
    <line x1="200" y1="494" x2="200" y2="540" class="lien" marker-end="url(#df-pointe)" />
    <line x1="560" y1="494" x2="560" y2="540" class="lien" marker-end="url(#df-pointe)" />
    <rect x="50" y="542" width="300" height="104" rx="6" class="case" />
    <text x="200" y="586" class="ligne">Groupe A</text>
    <text x="200" y="624" class="effectif">n = 9 000</text>
    <rect x="410" y="542" width="300" height="104" rx="6" class="case" />
    <text x="560" y="586" class="ligne">Groupe B</text>
    <text x="560" y="624" class="effectif">n = 6 000</text>
  </svg>
</template>

<style scoped>
.diagramme-flux {
  display: block;
  font-family: 'Open Sans', sans-serif;
}
.case {
  fill: #ffffff;
  stroke: var(--eds-bordure);
  stroke-width: 2;
}
.case.forte {
  fill: var(--eds-prune-fonce);
  stroke: var(--eds-prune-fonce);
}
.lien {
  stroke: var(--eds-accent);
  stroke-width: 3;
}
.pointe { fill: var(--eds-accent); }
.ligne {
  font-size: 28px;
  font-weight: 500;
  text-anchor: middle;
  fill: var(--eds-texte);
}
.effectif {
  font-size: 30px;
  font-weight: 800;
  text-anchor: middle;
  fill: var(--eds-prune);
}
.gauche { text-anchor: start; }
.blanc { fill: #ffffff; }
</style>
