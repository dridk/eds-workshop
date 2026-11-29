<script setup lang="ts">
import { computed } from 'vue'
import { handleBackground } from '@slidev/client/layoutHelper.ts'

const props = defineProps({
  background: { default: '' },
})

// Image plein cadre éventuelle, sans le voile sombre du thème (par défaut : dégradé Exed).
const style = computed(() => handleBackground(props.background, false))
</script>

<template>
  <div class="slidev-layout cover" :style="style">
    <img v-if="$frontmatter.accueil" class="logo-arcs" src="/logos/centralesupelec-exed-arcs.png" alt="CentraleSupélec Exed" width="567" height="550" />
    <img class="logo-exed" src="/logos/centralesupelec-exed-blanc.png" alt="CentraleSupélec Exed" width="168" height="96" />
    <div class="cover-contenu">
      <p v-if="$frontmatter.surtitre" class="surtitre">
        {{ $frontmatter.surtitre }}
      </p>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.cover {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: linear-gradient(135deg, #b51227 0%, #b51227 50%, #63003c 100%);
}

/* Page d’accueil : logo dans les arcs, repris du masque du template Exed. */
.logo-arcs {
  position: absolute;
  top: 0;
  left: 0;
  width: 567px;
  height: 550px;
}

.logo-exed {
  position: absolute;
  right: 100px;
  bottom: 80px;
  width: 168px;
  height: 96px;
}

.cover-contenu {
  max-width: 1000px;
}

.cover :deep(.surtitre) {
  margin-bottom: 20px;
  color: #efebf1;
}

.cover :deep(h1) {
  margin-bottom: 56px;
  font-family: 'Montserrat', sans-serif;
  font-size: 96px;
  font-weight: 700;
  line-height: 1.08;
  color: #ffffff;
}

.cover :deep(p.auteur) {
  margin-bottom: 8px;
  font-size: 36px;
  font-weight: 700;
  color: #ffffff;
}

.cover :deep(p.date) {
  font-size: 30px;
  color: #e3dbe9;
}
</style>
