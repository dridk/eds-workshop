<!--
  En-tête, puis deux colonnes égales :

  # Titre
  ::gauche::
  explication
  ::droite::
  exemple ou code
-->
<template>
  <div class="slidev-layout">
    <Entete />
    <slot />
    <div class="deux-colonnes">
      <div><slot name="gauche" /></div>
      <div><slot name="droite" /></div>
    </div>
  </div>
</template>
