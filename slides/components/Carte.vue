<!-- Carte blanche. `niveau` (1, 2 ou 3) fixe la couleur du bandeau ; sans `niveau`, pas de bandeau. -->
<script setup lang="ts">
defineProps<{ niveau?: 1 | 2 | 3 | '1' | '2' | '3', libelle?: string, titre?: string }>()
const bandeaux: Record<string, string> = { 1: 'var(--eds-violet-clair)', 2: 'var(--eds-violet)', 3: 'var(--eds-prune-fonce)' }
</script>

<template>
  <div class="carte">
    <div v-if="niveau" class="bandeau" :style="{ background: bandeaux[String(niveau ?? 1)] }" />
    <div class="corps">
      <p v-if="libelle" class="carte-libelle">{{ libelle }}</p>
      <p v-if="titre" class="carte-titre">{{ titre }}</p>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.carte {
  background: #ffffff;
  border: 1px solid var(--eds-bordure);
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(99, 0, 60, 0.06);
  overflow: hidden;
}
.bandeau {
  height: 8px;
}
.corps {
  padding: 40px 44px 44px;
  font-size: 32px;
  color: var(--eds-texte);
}
.carte-libelle {
  margin: 0 0 12px;
  font-size: 24px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--eds-accent);
}
.carte-titre {
  margin: 0 0 20px;
  font-size: 46px;
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: var(--eds-titre);
}
</style>
