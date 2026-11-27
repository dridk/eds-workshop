<!-- Carte blanche. `niveau` (1, 2 ou 3) fixe la couleur du bandeau ; sans `niveau`, pas de bandeau. -->
<script setup lang="ts">
defineProps<{ niveau?: 1 | 2 | 3 | '1' | '2' | '3', libelle?: string, titre?: string }>()
const bandeaux: Record<string, string> = { 1: '#aac6e6', 2: '#4b7cb5', 3: '#17456f' }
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
  border: 1px solid #dde4ec;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(18, 49, 77, 0.06);
  overflow: hidden;
}
.bandeau {
  height: 8px;
}
.corps {
  padding: 40px 44px 44px;
  font-size: 32px;
  color: #3a4a61;
}
.carte-libelle {
  margin: 0 0 12px;
  font-size: 24px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: #1f6ab0;
}
.carte-titre {
  margin: 0 0 20px;
  font-size: 46px;
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: #12314d;
}
</style>
