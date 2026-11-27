<!--
  Interroger l'EDS en langage naturel.
  L'utilisateur pose sa question dans LibreChat (modèle interne Qwen 3.8).
  Le modèle appelle les outils du serveur MCP exposé par l'EDS, qui exécute
  les requêtes SQL sur ClickHouse et s'appuie sur les annotations des tables.
-->
<script setup lang="ts">
const L = 1720, H = 420
const caseY = 80, caseH = 300
const milieu = caseY + caseH / 2
const ecart = 32
const jeu = 8

const caseL = 320
const utilisateur = { x: 0, l: caseL }
const librechat = { x: 440, l: caseL }
const groupe = { x: 910, l: L - 910 }
const mcp = { x: 950, l: caseL }
const clickhouse = { x: 1360, l: caseL }

const liens = [
  { de: utilisateur, vers: librechat, aller: 'question', retour: 'réponse' },
  { de: librechat, vers: mcp, aller: 'API HTTP' },
  { de: mcp, vers: clickhouse, aller: 'SQL' },
].map(l => {
  const x1 = l.de.x + l.de.l + jeu
  const x2 = l.vers.x - jeu
  return { ...l, x1, x2, cx: (x1 + x2) / 2 }
})

const px = (c: { x: number, l: number }) => ({
  left: `${c.x}px`, top: `${caseY}px`, width: `${c.l}px`, height: `${caseH}px`,
})
</script>

<template>
  <div class="schema-llm" :style="{ width: `${L}px`, height: `${H}px` }">
    <div class="groupe" :style="{ left: `${groupe.x}px`, width: `${groupe.l}px`, height: `${H}px` }">
      <p class="groupe-nom">EDS</p>
    </div>

    <svg class="liens" :viewBox="`0 0 ${L} ${H}`" :width="L" :height="H" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="llm-pointe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0 1L10 5L0 9z" fill="#12314d" />
        </marker>
      </defs>
      <g v-for="l in liens" :key="l.aller">
        <line :x1="l.x1" :y1="milieu - ecart" :x2="l.x2" :y2="milieu - ecart" class="lien" marker-end="url(#llm-pointe)" />
        <line :x1="l.x2" :y1="milieu + ecart" :x2="l.x1" :y2="milieu + ecart" class="lien" marker-end="url(#llm-pointe)" />
        <template v-if="l.retour">
          <text :x="l.cx" :y="milieu - ecart - 22" class="lien-texte">{{ l.aller }}</text>
          <text :x="l.cx" :y="milieu + ecart + 22" class="lien-texte">{{ l.retour }}</text>
        </template>
        <text v-else :x="l.cx" :y="milieu" class="lien-texte">{{ l.aller }}</text>
      </g>
    </svg>

    <div class="case" :style="px(utilisateur)">
      <ph-user class="case-icone" />
      <p class="case-nom">Utilisateur</p>
      <p class="question">« Combien de patients diabétiques hospitalisés en 2025 ? »</p>
    </div>

    <div class="case" :style="px(librechat)">
      <ph-chats-circle class="case-icone" />
      <p class="case-nom">LibreChat</p>
      <p class="case-desc">Modèle interne</p>
      <p class="mono">Qwen 3.8</p>
    </div>

    <div class="case" :style="px(mcp)">
      <ph-plugs-connected class="case-icone" />
      <p class="case-nom">Serveur MCP</p>
      <p class="case-desc">Outils exposés au modèle</p>
    </div>

    <div class="case" :style="px(clickhouse)">
      <img class="case-logo" src="/logos/clickhouse.svg" alt="" />
      <p class="case-nom">ClickHouse</p>
      <p class="case-desc">Tables annotées</p>
    </div>
  </div>
</template>

<style scoped>
.schema-llm {
  position: relative;
  margin-top: 24px;
  font-family: 'Manrope', sans-serif;
}


.groupe {
  position: absolute;
  top: 0;
  box-sizing: border-box;
  border: 2px solid var(--eds-bleu-clair);
  border-radius: 10px;
}
.groupe-nom {
  margin: 0;
  padding: 18px 26px 0;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--eds-action);
}

.liens {
  position: absolute;
  inset: 0;
  overflow: visible;
}
.lien {
  stroke: var(--eds-marine-fonce);
  stroke-width: 2.5;
}
.lien-texte {
  dominant-baseline: central;
  font-size: 22px;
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
  justify-content: center;
  gap: 6px;
  padding: 0 20px;
  border: 1px solid var(--eds-bordure);
  border-radius: 8px;
  background: var(--eds-carte);
  box-shadow: var(--eds-ombre);
  text-align: center;
}
.case-icone {
  width: 48px;
  height: 48px;
  color: var(--eds-action);
}
.case-logo {
  height: 48px;
}
.case-nom {
  margin: 4px 0 0;
  font-size: 28px;
  font-weight: 700;
  color: var(--eds-marine-fonce);
}
.case-desc {
  margin: 0 0 6px;
  font-size: 22px;
  color: var(--eds-gris);
}
.question {
  margin: 8px 0 0;
  font-size: 22px;
  font-style: italic;
  line-height: 1.35;
  color: var(--eds-texte);
}
.mono {
  margin: 0;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 22px;
  font-weight: 600;
  color: var(--eds-bleu-mono);
}
</style>
