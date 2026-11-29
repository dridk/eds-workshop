<!-- Bloc plein bleu marine, pour le message à retenir. -->
<script setup lang="ts">
defineProps<{ titre?: string }>()
</script>

<template>
  <div class="bloc-plein">
    <p v-if="titre" class="bloc-titre">{{ titre }}</p>
    <slot />
  </div>
</template>

<style scoped>
.bloc-plein {
  padding: 44px 48px;
  border-radius: 6px;
  background: var(--eds-prune-fonce);
  font-size: 32px;
  color: var(--eds-violet-tres-clair);
}
.bloc-titre {
  margin: 0 0 14px;
  font-size: 48px;
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: #ffffff;
}
.bloc-plein :deep(strong) {
  color: #ffffff;
}
</style>
