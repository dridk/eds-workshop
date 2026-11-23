---
theme: default
title: Démo du système de design
canvasWidth: 1920
aspectRatio: 16/9
colorSchema: light
fonts:
  sans: Manrope
  mono: IBM Plex Mono
  weights: '400,500,600,700,800'
  provider: google
comark: true
layout: deux-colonnes
surtitre: 01 · Principe
---

# Une idée par slide

::gauche::

L’explication tient à gauche, en phrases courtes. Le texte fort sert à **marquer le mot important**, sans changer de taille.

<p class="libelle" style="margin-top: 48px">Étiquettes</p>
<div class="chips">
  <Chip>patient_id</Chip>
  <Chip>sejour_id</Chip>
  <Chip>date_entree</Chip>
</div>

::droite::

<BlocPlein titre="À retenir">

L’exemple ou le code se place à droite, dans un seul bloc.

</BlocPlein>

---
surtitre: 02 · Niveaux
valide: true
---

# Trois niveaux de cartes

<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px">
  <Carte niveau="1" libelle="Niveau 1" titre="Source">Les données telles qu’elles sortent du logiciel.</Carte>
  <Carte niveau="2" libelle="Niveau 2" titre="Entrepôt">Les données nettoyées et reliées entre elles.</Carte>
  <Carte niveau="3" libelle="Niveau 3" titre="Étude">L’extrait préparé pour une question précise.</Carte>
</div>

<div style="margin-top: 56px; display: flex; align-items: center; gap: 24px">
  <Chip>source</Chip> <Fleche /> <Chip>entrepôt</Chip> <Fleche /> <Chip>étude</Chip>
</div>

---
layout: deux-colonnes
surtitre: 03 · Code
---

# Un bloc de code coloré à la main

::gauche::

<p class="libelle">Requête</p>
<pre class="bloc-code"><span class="c-cle">SELECT</span> patient_id, date_entree
<span class="c-cle">FROM</span> <span class="c-sec">eds.</span>sejour
<span class="c-cle">WHERE</span> date_entree >= <span class="c-sec">'2026-01-01'</span></pre>

::droite::

<p class="libelle">Légende</p>
<div class="legende">
  <span>patient_id</span><span>Identifiant du patient dans l’entrepôt.</span>
  <span>date_entree</span><span>Date d’entrée du séjour.</span>
  <span>eds.sejour</span><span>Table des séjours hospitaliers.</span>
</div>
