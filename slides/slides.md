---
theme: default
title: Entrepôt de données de santé
canvasWidth: 1920
aspectRatio: 16/9
colorSchema: light
fonts:
  sans: Manrope
  mono: IBM Plex Mono
  weights: '400,500,600,700,800'
  provider: google
drawings:
  persist: false
transition: slide-left
comark: true
layout: cover
background: /wallpaper.png
surtitre: Workshop
---

# Entrepôt de données de santé

<p class="auteur">Dr Sacha SCHUTZ</p>
<p class="date">23 novembre 2026</p>

---
surtitre: Introduction
---

# Notre journée

Apprendre à **construire** et **exploiter** un entrepôt de données de santé (EDS).

<div class="blocs-journee">
  <Carte titre="Introduction">
    Définition et réglementation.
  </Carte>
  <Carte titre="Données source">
    Comprendre les données hospitalières.
  </Carte>
  <carbon-chevron-right class="journee-chevron" />
  <Carte titre="Architecture">
    Construire un ETL en Python.
  </Carte>
  <carbon-chevron-right class="journee-chevron" />
  <Carte titre="Exploitation">
    Savoir réaliser une étude sur un EDS.
  </Carte>
</div>

---
surtitre: Introduction
---

# Qu’est-ce qu’un entrepôt de données de santé ?

Une **base de données** qui rassemble durablement des données de santé provenant de différentes sources.

<div class="flux">
  <div class="flux-colonne">
    <p class="libelle">Sources</p>
    <div class="flux-case">Dossier patient</div>
    <div class="flux-case">Biologie</div>
    <div class="flux-case">Imagerie</div>
    <div class="flux-case">PMSI</div>
  </div>
  <Fleche taille="88" />
  <div class="flux-centre">
    <BlocPlein titre="EDS"><carbon-data-base class="eds-icone" /></BlocPlein>  </div>
  <Fleche taille="88" />
  <div class="flux-colonne">
    <p class="libelle">Usages</p>
    <div class="flux-case"><span v-mark.circle="{ at: [1, 2], color: '#d32f2f', padding: [8, 16] }">La recherche</span></div>
    <div class="flux-case"><span v-mark.circle="{ at: 2, color: '#d32f2f', padding: [8, 16] }">Le décisionnel</span></div>
    <div class="flux-case"><span v-mark.circle="{ at: 2, color: '#d32f2f', padding: [8, 16] }">Le soin</span></div>
  </div>
</div>

---
surtitre: Introduction
---

# Les EDS en France

<div class="carte-eds">
  <div class="cadre carte"><img src="/images/carte-eds-france.png" alt="Carte des entrepôts de données de santé en France" /></div>
  <div class="carte-eds-droite">
    <div class="carte-eds-chiffres">
      <div><span class="chiffre">52</span><span>acteurs publics</span></div>
      <div><span class="chiffre">45</span><span>acteurs privés à but non lucratif</span></div>
      <div><span class="chiffre">31</span><span>acteurs privés</span></div>
    </div>
    <div class="cadre courbe"><img src="/images/courbe-eds-france.png" alt="Évolution du nombre d’EDS recensés par la CNIL depuis 2017" /></div>
  </div>
</div>

<p class="note-bas">Source : <a href="https://carto-eds.beta.cnil.fr/" target="_blank">carto-eds.beta.cnil.fr</a></p>

---
src: ./pages/00-reglementation.md
---

---
src: ./pages/01-donnees-source.md
---

---
src: ./pages/02-transformation.md
---

---
src: ./pages/04-methodologie.md
---
