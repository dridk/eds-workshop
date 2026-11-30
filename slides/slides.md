---
theme: default
title: Entrepôt de données de santé
canvasWidth: 1920
aspectRatio: 16/9
colorSchema: light
fonts:
  sans: Open Sans
  serif: Montserrat
  mono: IBM Plex Mono
  weights: '400,500,600,700,800'
  provider: google
drawings:
  persist: false
transition: slide-left
comark: true
layout: cover
accueil: true
surtitre: Workshop
---

# Entrepôt de données de santé

<p class="auteur">Dr Sacha SCHUTZ</p>
<p class="date">1 décembre 2026</p>

---
surtitre: Introduction
---

# Dr Sacha Schutz

<div class="intervenant">
  <div class="intervenant-identite">
    <p class="intervenant-role">Praticien hospitalier au CHU de Brest · Responsable de l’entrepôt de données de santé</p>
  </div>
  <div class="intervenant-parcours">
    <div class="parcours-bloc">
      <p class="libelle">Au CHU de Brest</p>
      <p>Depuis 3 ans, conception et déploiement d’une architecture de type <strong>data lake</strong>.</p>
    </div>
    <div class="parcours-bloc">
      <p class="libelle">Qualifications</p>
      <ul>
        <li>Médecin, spécialiste en <strong>génétique moléculaire</strong></li>
        <li><strong>Bioinformaticien</strong></li>
      </ul>
    </div>
    <div class="parcours-bloc">
      <p class="libelle">Expériences</p>
      <ul>
        <li>Développement <strong>C++</strong> et logiciels <strong>open source</strong></li>
        <li><strong>Data engineering</strong></li>
        <li>Développeur <strong>freelance</strong></li>
      </ul>
    </div>
  </div>
</div>

---
surtitre: Introduction
---

# Notre journée

Apprendre à **construire** et **exploiter** un entrepôt de données de santé (EDS).

[https://github.com/dridk/eds-workshop](https://github.com/dridk/eds-workshop)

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

---
surtitre: Conclusion
---

# Références

<div class="references">
  <div>
    <p class="libelle">Aspects réglementaires des EDS</p>
    <p>GIRCI Île-de-France, webinaire juridique : constitution d’un EDS (2023)</p>
    <a href="https://girci-idf.fr/wp-content/uploads/2023/10/20230704_Webinaire-Juridique_Constitution-d_un-EDS.pdf" target="_blank">girci-idf.fr/…/20230704_Webinaire-Juridique_Constitution-d_un-EDS.pdf</a>
  </div>
  <div>
    <p class="libelle">Check-list de conformité EDS</p>
    <p>CNIL, check-list de conformité au référentiel EDS</p>
    <a href="https://www.cnil.fr/sites/cnil/files/atoms/files/check-list_de_conformite_referentiel-donnes-sante.pdf" target="_blank">cnil.fr/…/check-list_de_conformite_referentiel-donnes-sante.pdf</a>
  </div>
  <div>
    <p class="libelle">OMOP en français</p>
    <p>Health Data Hub, documentation du SNDS</p>
    <a href="https://documentation-snds.health-data-hub.fr/omop/" target="_blank">documentation-snds.health-data-hub.fr/omop</a>
  </div>
</div>

---
surtitre: Conclusion
---

# Mise en pratique

À partir de ce que vous avez appris, construisez un **ETL** sur le **jeu de données synthétique** et essayez de répondre à une **question scientifique**. Pas besoin d’avoir une réponse, mais expliquez la **méthode**.

<p class="note-bas">Dépôt : <a href="https://github.com/dridk/eds-workshop" target="_blank">github.com/dridk/eds-workshop</a></p>

---
layout: merci
---

# Merci
