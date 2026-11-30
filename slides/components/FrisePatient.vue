<!--
  Frise d'exemple : un patient (IPP), ses séjours (IEP) et, dans chaque séjour,
  ses mouvements d'unité en unité. Les largeurs (`duree`) sont proportionnelles au temps.
-->
<script setup lang="ts">
import { computed } from 'vue'

interface Mouvement { unite: string, duree: number }
interface Sejour { nom: string, nda: string, mouvements: Mouvement[] }

const props = withDefaults(defineProps<{ ipp?: string, sejours?: Sejour[], ecart?: number, focus?: number }>(), {
  ipp: '4521873',
  focus: 0,
  ecart: 2,
  sejours: () => [
    {
      nom: 'Séjour 1', nda: '2026001',
      mouvements: [
        { unite: 'Urgences', duree: 1.5 },
        { unite: 'Cardiologie', duree: 2 },
        { unite: 'Réanimation', duree: 2 },
        { unite: 'Cardiologie', duree: 1.5 },
      ],
    },
    {
      nom: 'Séjour 2', nda: '2026087',
      mouvements: [{ unite: 'Hôpital de jour', duree: 3 }],
    },
  ],
})

const total = (s: Sejour) => s.mouvements.reduce((t, m) => t + m.duree, 0)

// Une colonne par séjour (largeur ∝ durée), séparées par une colonne vide pour l'intervalle.
const colonnes = computed(() =>
  ['230px', ...props.sejours.flatMap((s, i) => [...(i > 0 ? [props.ecart] : []), total(s)].map(n => `minmax(0, ${n}fr)`))].join(' '))
const colonne = (i: number) => 2 + 2 * i
// Mise en avant d'un niveau (1 patient, 2 séjours, 3 mouvements) ; 0 = tout visible.
const estompe = (niveau: number) => ({ estompe: props.focus > 0 && props.focus !== niveau })
const pistes = (s: Sejour) => s.mouvements.map(m => `minmax(0, ${m.duree}fr)`).join(' ')
</script>

<template>
  <div class="frise" :style="{ gridTemplateColumns: colonnes }">
    <span class="frise-niveau" :class="estompe(1)">Patient</span>
    <div class="bloc patient" :class="estompe(1)"><b>Patient</b><span>IPP {{ ipp }}</span></div>

    <span class="frise-niveau" :class="estompe(2)">Séjours</span>
    <div v-for="(s, i) in sejours" :key="`s-${s.nda}`" class="bloc sejour" :class="estompe(2)" :style="{ gridColumn: colonne(i) }">
      <b>{{ s.nom }}</b><span>IEP {{ s.nda }}</span>
    </div>

    <span class="frise-niveau" :class="estompe(3)">Mouvements</span>
    <div v-for="(s, i) in sejours" :key="`m-${s.nda}`" class="groupe" :class="estompe(3)" :style="{ gridColumn: colonne(i), gridTemplateColumns: pistes(s) }">
      <div v-for="(m, j) in s.mouvements" :key="j" class="bloc mouvement">{{ m.unite }}</div>
    </div>

    <div class="axe">temps</div>
  </div>
</template>

<style scoped>
.frise {
  display: grid;
  column-gap: 8px;
  row-gap: 18px;
  align-items: stretch;
}
.frise-niveau,
.bloc,
.groupe {
  transition: opacity 0.35s ease;
}
.estompe {
  opacity: 0.25;
}
.frise-niveau {
  grid-column: 1;
  align-self: center;
  font-size: 24px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--eds-gris);
}
.groupe {
  display: grid;
  column-gap: 8px;
}
.bloc {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-radius: var(--eds-rayon);
  line-height: 1.25;
}
.bloc b {
  font-weight: 700;
}
.bloc span {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 22px;
}
.patient {
  grid-column: 2 / -1;
  padding: 18px 28px;
  background: var(--eds-prune);
  color: #ffffff;
  font-size: 30px;
}
.patient span {
  color: var(--eds-violet-clair);
}
.sejour {
  padding: 16px 24px;
  background: var(--eds-carte);
  border: 2px solid var(--eds-violet);
  color: var(--eds-titre);
  font-size: 28px;
}
.sejour span {
  color: var(--eds-gris);
}
.mouvement {
  padding: 18px 12px;
  text-align: center;
  background: var(--eds-carte);
  border: 1px solid var(--eds-bordure);
  box-shadow: var(--eds-ombre);
  color: var(--eds-texte);
  font-size: 24px;
  white-space: nowrap;
}
.axe {
  grid-column: 2 / -1;
  position: relative;
  height: 32px;
  padding-right: 24px;
  text-align: right;
  font-size: 22px;
  color: var(--eds-gris);
  border-top: 2px solid var(--eds-violet-clair);
}
.axe::after {
  content: '';
  position: absolute;
  top: -8px;
  right: 0;
  border: 7px solid transparent;
  border-left: 12px solid var(--eds-violet-clair);
}
</style>
