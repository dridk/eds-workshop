<script setup lang="ts">
import { computed } from 'vue'
import { handleBackground } from '@slidev/client/layoutHelper.ts'

const props = defineProps({
  background: { default: '' },
})

// Image plein cadre, sans le voile sombre du thème.
const style = computed(() => handleBackground(props.background, false))
</script>

<template>
  <div class="slidev-layout cover" :style="style">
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
  background-color: #12314d;
}

.cover-contenu {
  max-width: 1000px;
}

.cover :deep(.surtitre) {
  margin-bottom: 20px;
  color: #aac6e6;
}

.cover :deep(h1) {
  margin-bottom: 56px;
  font-size: 96px;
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
  color: #d6e4f2;
}
</style>
