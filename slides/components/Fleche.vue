<!-- Flèche. `sens` : droite (défaut), bas, gauche, haut. `angle` (degrés, sens horaire) : rotation libre, prioritaire sur `sens`. -->
<script setup lang="ts">
defineProps<{ sens?: 'droite' | 'bas' | 'gauche' | 'haut', taille?: number | string, angle?: number }>()
const rotations = { droite: 0, bas: 90, gauche: 180, haut: 270 }
</script>

<template>
  <svg
    class="fleche"
    viewBox="0 0 64 64"
    :width="taille ?? 64"
    :height="taille ?? 64"
    fill="none"
    stroke="var(--eds-accent)"
    stroke-width="4"
    stroke-linecap="round"
    stroke-linejoin="round"
    :style="{ transform: `rotate(${angle ?? rotations[sens ?? 'droite']}deg)` }"
  >
    <path d="M8 32h46M38 16l16 16-16 16" />
  </svg>
</template>

<style scoped>
.fleche {
  display: inline-block;
  vertical-align: middle;
}
</style>
