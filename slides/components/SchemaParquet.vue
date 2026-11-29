<!--
  Stockage ligne (CSV) contre stockage colonne (Parquet).
  Chaque colonne de la table a sa teinte ; les deux bandes montrent l'ordre des valeurs en mémoire.
  `etape` : 0 = table seule, 1 = + bande ligne, 2 = + bande colonne, 3 = lecture d'une seule colonne.
-->
<script setup lang="ts">
withDefaults(defineProps<{ etape?: number }>(), { etape: 3 })

const colonnes = ['ipp', 'examen', 'valeur']
const lignes = [
  ['1234', 'Hb', '13.8'],
  ['1234', 'Leuco', '7.2'],
  ['7845', 'Hb', '11.2'],
  ['7845', 'Créat', '92'],
]

const parLigne = lignes.flatMap(l => l.map((v, c) => ({ v, c })))
const parColonne = colonnes.flatMap((_, c) => lignes.map(l => ({ v: l[c], c })))
</script>

<template>
  <div class="schema-parquet">
    <table class="table">
      <thead><tr><th v-for="(nom, c) in colonnes" :key="nom" :class="`t${c}`">{{ nom }}</th></tr></thead>
      <tbody>
        <tr v-for="(l, i) in lignes" :key="i"><td v-for="(v, c) in l" :key="c" :class="`t${c}`">{{ v }}</td></tr>
      </tbody>
    </table>

    <div class="bande-bloc" :class="{ cache: etape < 1 }">
      <p class="libelle">CSV : ligne par ligne</p>
      <div class="bande">
        <span v-for="(x, i) in parLigne" :key="i" :class="[`t${x.c}`, { lu: etape >= 3 && x.c === 2 }]">{{ x.v }}</span>
      </div>
    </div>

    <div class="bande-bloc" :class="{ cache: etape < 2 }">
      <p class="libelle">Parquet : colonne par colonne</p>
      <div class="bande">
        <span v-for="(x, i) in parColonne" :key="i" :class="[`t${x.c}`, { lu: etape >= 3 && x.c === 2 }]">{{ x.v }}</span>
      </div>
    </div>

    <p class="moyenne" :class="{ cache: etape < 3 }">
      AVG(valeur) : en Parquet, un seul bloc contigu à lire.
    </p>
  </div>
</template>

<style scoped>
.schema-parquet {
  --t0: var(--eds-violet-tres-clair);
  --t1: var(--eds-violet-clair);
  --t2: var(--eds-violet);
  font-family: 'IBM Plex Mono', monospace;
}

.table {
  border-collapse: collapse;
  font-size: 26px;
  margin-bottom: 40px;
}
.table th,
.table td {
  padding: 6px 22px;
  border: 1px solid #ffffff;
  text-align: left;
}
.table th {
  font-weight: 700;
}

.t0 { background: var(--t0); color: var(--eds-titre); }
.t1 { background: var(--t1); color: var(--eds-titre); }
.t2 { background: var(--t2); color: #ffffff; }

.bande-bloc {
  margin-bottom: 32px;
  font-family: 'Open Sans', sans-serif;
  transition: opacity 0.35s ease;
}
.bande-bloc .libelle {
  margin-bottom: 12px;
}
.bande {
  display: flex;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 20px;
}
.bande span {
  flex: 1;
  padding: 10px 0;
  text-align: center;
  border-right: 1px solid #ffffff;
  transition: opacity 0.35s ease;
}

/* Étape 3 : seules les valeurs lues restent pleines. */
.bande:has(.lu) span:not(.lu) {
  opacity: 0.3;
}

.moyenne {
  font-family: 'Open Sans', sans-serif;
  font-weight: 700;
  color: var(--eds-titre);
  transition: opacity 0.35s ease;
}

.cache {
  opacity: 0;
}
</style>
