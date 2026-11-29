<!-- Slide de fin, reprise de la dernière diapositive du template Exed (masque « Merci »). -->
<template>
  <div class="slidev-layout merci">
    <div class="disque disque-haut" />
    <div class="disque disque-bas" />
    <img class="arcs" src="/logos/merci-arcs.png" alt="" />
    <div class="merci-texte">
      <slot>
        <h1>Merci</h1>
      </slot>
    </div>
    <img class="logo-exed" src="/logos/centralesupelec-exed-blanc.png" alt="CentraleSupélec Exed" />
  </div>
</template>

<style scoped>
/* Positions converties depuis le pptx (1920 × 1080 px). */
.merci {
  position: relative;
  overflow: hidden;
  padding: 0;
  background: #ffffff;
}

.disque {
  position: absolute;
  width: 1049px;
  height: 1049px;
  border-radius: 50%;
  background: linear-gradient(180deg, #63003c 0%, #b51227 50%, #b51227 100%);
}

.disque-haut {
  left: -408px;
  top: -89px;
}

.disque-bas {
  left: 1125px;
  top: 556px;
}

.arcs {
  position: absolute;
  left: 387px;
  top: 118px;
  width: 1147px;
  height: 945px;
}

.merci-texte {
  position: absolute;
  left: 464px;
  top: 501px;
  width: 992px;
  height: 84px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.merci :deep(h1) {
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  font-size: 84px;
  font-weight: 700;
  line-height: 1;
  color: #b51227;
}

.logo-exed {
  position: absolute;
  left: 1664px;
  top: 924px;
  width: 226px;
  height: auto;
}
</style>
