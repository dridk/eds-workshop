<!--
  Schéma d'interopérabilité : une case par silo, branchée à l'horizontale sur la colonne EAI.
  En boucle : l'émetteur envoie un message à l'EAI, qui le redistribue à tous les autres outils.
-->
<script setup lang="ts">
interface Silo { nom: string, metier: string }

const props = withDefaults(defineProps<{ emetteur?: string, gauche?: Silo[], droite?: Silo[] }>(), {
  emetteur: 'GAM',
  gauche: () => [
    { nom: 'PACS', metier: 'Radiologie' },
    { nom: 'SIL', metier: 'Biologie' },
    { nom: 'GAM', metier: 'Administratif' },
    { nom: 'DPI', metier: 'Clinique' },
  ],
  droite: () => [
    { nom: 'SAU', metier: 'Urgences' },
    { nom: 'Pharmacie', metier: 'Prescription' },
    { nom: 'PMSI', metier: 'Médico-éco' },
  ],
})

const L = 1720, H = 500
const cx = L / 2, cy = H / 2
const caseL = 380, caseH = 98, ecart = 26
const eaiL = 220, eaiH = 488
const marge = 130
const jeu = 16 // espace entre un trait et les bords qu'il relie

function colonne(silos: Silo[], cote: -1 | 1) {
  const total = silos.length * caseH + (silos.length - 1) * ecart
  const x = cote < 0 ? marge : L - marge - caseL
  return silos.map((silo, i) => {
    const y = (H - total) / 2 + i * (caseH + ecart)
    return {
      ...silo, x, y,
      tx: x + caseL / 2, milieu: y + caseH / 2,
      // Le lien est horizontal : du bord intérieur de la case (1) au flanc de l'EAI (2).
      x1: cote < 0 ? x + caseL + jeu : x - jeu,
      x2: cx + cote * (eaiL / 2 + jeu),
    }
  })
}

const noeuds = [...colonne(props.gauche, -1), ...colonne(props.droite, 1)]

const emet = (nom: string) => nom === props.emetteur
const recoit = (nom: string) => nom !== props.emetteur

function trajet(n: typeof noeuds[number]) {
  return { '--x1': `${n.x1}px`, '--x2': `${n.x2}px`, '--y': `${n.milieu}px` }
}
</script>

<template>
  <div class="schema-eai">
    <svg :viewBox="`0 0 ${L} ${H}`" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="eai-pointe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
          <path d="M0 1L10 5L0 9z" class="pointe" />
        </marker>
      </defs>

      <g v-for="n in noeuds" :key="n.nom" class="silo">
        <line
          class="lien" :x1="n.x1" :y1="n.milieu" :x2="n.x2" :y2="n.milieu"
          :marker-start="'url(#eai-pointe)'"
          :marker-end="'url(#eai-pointe)'"
        />
        <rect class="case" :x="n.x" :y="n.y" :width="caseL" :height="caseH" rx="6" />
        <text :x="n.tx" :y="n.milieu - 15" class="silo-nom" text-anchor="middle" dominant-baseline="central">{{ n.nom }}</text>
        <text :x="n.tx" :y="n.milieu + 23" class="silo-metier" text-anchor="middle" dominant-baseline="central">{{ n.metier }}</text>
      </g>

      <rect class="eai" :x="cx - eaiL / 2" :y="cy - eaiH / 2" :width="eaiL" :height="eaiH" rx="6" />
      <text :x="cx" :y="cy - 16" class="eai-nom" text-anchor="middle" dominant-baseline="central">EAI</text>
      <text :x="cx" :y="cy + 36" class="eai-role route" text-anchor="middle" dominant-baseline="central">routeur</text>

      <g>
        <template v-for="n in noeuds" :key="n.nom">
          <circle v-if="emet(n.nom)" class="message entrant" r="12" :style="trajet(n)" />
          <circle v-if="recoit(n.nom)" class="message sortant" r="12" :style="trajet(n)" />
        </template>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.schema-eai {
  --cycle: 3.2s;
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
.pointe {
  fill: var(--eds-bleu-clair);
}

.case {
  fill: var(--eds-carte);
  stroke: var(--eds-bordure);
  stroke-width: 2;
  filter: drop-shadow(0 1px 3px rgba(18, 49, 77, 0.06));
}
.silo-nom {
  font-size: 32px;
  font-weight: 700;
  fill: var(--eds-marine-fonce);
}
.silo-metier {
  font-size: 23px;
  font-weight: 500;
  fill: var(--eds-gris);
}

.eai {
  fill: var(--eds-marine-fonce);
}
.eai-nom {
  font-size: 56px;
  font-weight: 800;
  fill: #ffffff;
}
.eai-role {
  font-size: 26px;
  font-weight: 600;
  fill: var(--eds-bleu-clair);
}
.eai-role.route {
  animation: routage var(--cycle) ease-in-out infinite;
}

.message {
  fill: var(--eds-action);
  stroke: #ffffff;
  stroke-width: 3;
  opacity: 0;
  animation-duration: var(--cycle);
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}
.message.entrant {
  animation-name: entrant;
}
.message.sortant {
  animation-name: sortant;
}

/* Un cycle : la case émet (0–38 %), l'EAI route (38–54 %), les cases reçoivent (54–90 %). */
@keyframes entrant {
  0% { transform: translate(var(--x1), var(--y)); opacity: 0; }
  5% { opacity: 1; }
  34% { transform: translate(var(--x2), var(--y)); opacity: 1; }
  38%, 100% { transform: translate(var(--x2), var(--y)); opacity: 0; }
}
@keyframes routage {
  0%, 34% { fill: var(--eds-bleu-clair); }
  42%, 50% { fill: #ffffff; }
  58%, 100% { fill: var(--eds-bleu-clair); }
}
@keyframes sortant {
  0%, 54% { transform: translate(var(--x2), var(--y)); opacity: 0; }
  58% { opacity: 1; }
  86% { transform: translate(var(--x1), var(--y)); opacity: 1; }
  90%, 100% { transform: translate(var(--x1), var(--y)); opacity: 0; }
}
</style>
