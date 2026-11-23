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

# Qu’est-ce qu’un entrepôt de données de santé ?

Un **collecteur unique** rassemblant l'ensemble des données hospitalières pour différentes finalitées.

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
    <BlocPlein titre="EDS">Entrepôt de données de santé : un seul endroit pour toutes les données.</BlocPlein>
    <p v-click="2" class="flux-ia">Le futur des EDS<br>se jouera avec les IA</p>
  </div>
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
clicks: 5
---

# Les propriétés d’un EDS : les 5 V

<div class="cinq-v">
  <div class="v-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="v-terme"><b>V</b>olume</span><span>Des données parfois massives.</span></div>
  <div class="v-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="v-terme"><b>V</b>élocité</span><span>Des données qui doivent être requêtables rapidement.</span></div>
  <div class="v-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="v-terme"><b>V</b>ariabilité</span><span>Des formats de données hétérogènes.</span></div>
  <div class="v-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="v-terme"><b>V</b>éracité</span><span>Des données à mettre en qualité.</span></div>
  <div class="v-ligne" :class="{ estompe: ![0, 5].includes($clicks) }"><span class="v-terme"><b>V</b>aleur</span><span>Uniquement des données valorisables.</span></div>
</div>

---
surtitre: Introduction
---

# Notre journée

Nous allons construire pas à pas un EDS, à partir de **données synthétiques**.

<div class="blocs-journee">
  <Carte titre="Données source">
    Comprendre les données hospitalières.
  </Carte>
  <Carte titre="Transformation">
    Construire un ETL en Python.
  </Carte>
  <Carte titre="Consommation">
    Exploiter la donnée d’un EDS.
  </Carte>
</div>

---
src: ./pages/01-donnees-source.md
---

---
src: ./pages/02-transformation.md
---

---
src: ./pages/03-consommation.md
---
