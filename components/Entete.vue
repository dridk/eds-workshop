<!-- Surtitre « 0N · Rubrique » et pastille « validé », lus dans le frontmatter de la slide. -->
<template>
  <p v-if="$frontmatter.surtitre" class="surtitre">
    {{ $frontmatter.surtitre }}
  </p>
  <div v-if="$frontmatter.valide" class="pastille-valide" aria-label="Validé">
    <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  </div>
</template>

<style scoped>
.pastille-valide {
  position: absolute;
  top: 142px;
  right: 100px;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #1a7f37;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
