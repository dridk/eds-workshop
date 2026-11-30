---
layout: cover
---

# Exploitation

<p class="sous-titre-cover">Savoir réaliser une étude sur un EDS.</p>

---
surtitre: Exploitation
---

# Exploiter la donnée d’un EDS

<div class="trois-approches">
  <Carte titre="Descriptive">
    Dénombrer l’activité et la suivre dans des tableaux de bord.
  </Carte>
  <Carte titre="Analytique">
    Étudier le devenir d’une population via une cohorte historique.
  </Carte>
  <Carte titre="Prédictif">
    Entraîner un modèle sur l’EDS pour faire des prédictions.
  </Carte>
  <Carte titre="Modèle de langage" class="carte-large">
    Interroger l’EDS en langage naturel.
  </Carte>
</div>

---
surtitre: Exploitation · Descriptive
clicks: 3
---

# L’approche descriptive

<div class="metiers descriptive">
  <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Indicateur d’activité</span><span>Suivre l’activité d’un service ou d’un établissement au cours du temps.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Dénombrement</span><span>Compter les patients qui répondent à des critères.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Faisabilité</span><span>Estimer, avant une étude, le nombre de patients recrutables.</span></div>
</div>

---
surtitre: Exploitation · Descriptive
---

# Exemple : le projet Orchidée

**Orchidée** : détecter et suivre les **épidémies émergentes** à partir des données de l’EDS.

<img class="image-sari" src="/images/sari.png" alt="Incidence absolue des infections respiratoires aiguës sévères (SARI) au CHRU de Brest" />

<p class="note-bas source-sari">Source : <a href="https://www.santepubliquefrance.fr/projet-orchidee-organisation-dun-reseau-de-centres-hospitaliers-impliques-dans-la-surveillance" target="_blank">santepubliquefrance.fr — Projet Orchidée</a></p>

<!-- Slide à compléter : exemple du projet Orchidée. -->

---
surtitre: Exploitation · Descriptive
---

# À vous !

À partir des **données de votre EDS**, détecter la **saisonnalité** des infections grippales.

---
surtitre: Exploitation · Analytique
clicks: 2
---

# La cohorte historique

On sélectionne une population **dans le passé** et on observe les événements qui surviennent ensuite.

<SchemaCohorte :etape="$clicks" />

<div class="legende-cohorte">
  <span><i class="pastille inclusion" />Inclusion</span>
  <span><i class="pastille evenement" />Événement</span>
  <span><i class="pastille censure" />Censure : fin du suivi ou perdu de vue</span>
</div>

---
surtitre: Exploitation · Analytique
clicks: 10
---

# Définir la population

<div class="deux-colonnes criteres">
  <div>
    <p class="libelle">Critères d’inclusion</p>
    <div class="metiers liste">
      <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span>Âge ≥ 18 ans.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span>Diagnostic de diabète de type 2 (CIM-10 E11).</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span>Premier séjour entre 2015 et 2020.</span></div>
    </div>
    <p class="libelle">Critères d’exclusion</p>
    <div class="metiers liste">
      <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span>Insuffisance rénale chronique (IRC) préexistante.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 5].includes($clicks) }"><span>Aucun suivi après l’inclusion.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 6].includes($clicks) }"><span>Opposition du patient à la réutilisation de ses données.</span></div>
    </div>
  </div>
  <div>
    <p class="libelle">Définir l’événement</p>
    <div class="metiers liste">
      <div class="metier-ligne" :class="{ estompe: ![0, 7].includes($clicks) }"><span>Critère : diagnostic d’IRC (CIM-10 N18).</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 8].includes($clicks) }"><span>Date : premier séjour codé N18.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 9].includes($clicks) }"><span>Délai : suivi jusqu’à 5 ans après l’inclusion.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 10].includes($clicks) }"><span>Censure : fin de suivi ou perdu de vue.</span></div>
    </div>
  </div>
</div>

---
surtitre: Exploitation · Analytique
---

# Le diagramme de flux

<div class="centre-schema">
  <DiagrammeFlux />
</div>

---
surtitre: Exploitation · Analytique
clicks: 3
---

# Le risque relatif

On compare la **fréquence de l’événement** chez les patients **exposés** et **non exposés**.

<div class="risque-relatif">
  <div>
    <p class="libelle">Tableau de contingence</p>
    <table class="tableau-rr">
      <thead>
        <tr><th></th><th>IRC</th><th>Pas d’IRC</th><th>Total</th></tr>
      </thead>
      <tbody>
        <tr><th>Exposés</th><td><i>a</i> = 60</td><td><i>b</i> = 940</td><td>1 000</td></tr>
        <tr><th>Non exposés</th><td><i>c</i> = 120</td><td><i>d</i> = 880</td><td>1 000</td></tr>
      </tbody>
    </table>
    <div class="formule-rr">

$$
RR = \frac{a \,/\, (a+b)}{c \,/\, (c+d)} = \frac{60 \,/\, 1000}{120 \,/\, 1000} = 0{,}5
$$

  </div>
  </div>
  <div>
    <p class="libelle">Interprétation</p>
    <div class="metiers rr-lecture">
      <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">RR = 1</span><span>Même risque dans les deux groupes : pas d’association.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">RR &gt; 1</span><span>Les exposés ont plus d’événements : facteur de risque.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">RR &lt; 1</span><span>Les exposés ont moins d’événements : facteur protecteur.</span></div>
    </div>
  </div>
</div>

<p class="note-bas">Exposition : un traitement ; événement : IRC à 5 ans.</p>

---
surtitre: Exploitation · Analytique
clicks: 2
---

# Comparer des vitesses de survenue

<div class="survie">
  <CourbesKaplanMeier />
  <div class="metiers survie-methodes">
    <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Kaplan-Meier</span><span>Estime la probabilité de rester sans événement au cours du temps.</span></div>
    <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Modèle de Cox</span><span>Estime un <i>hazard ratio</i>.<span class="hr-lecture"><span><b>HR = 1</b> même rythme</span><span><b>HR &gt; 1</b> plus vite dans A</span><span><b>HR &lt; 1</b> moins vite dans A</span></span></span></div>
  </div>
</div>

---
surtitre: Exploitation · Intelligence artificielle
---

# Les modèles prédictifs

Prédire, pour **un patient**, son risque de décès.

<table class="tableau-ml">
  <thead>
    <tr class="groupes">
      <th></th>
      <th></th>
      <th colspan="4"><span>Feature (<i>x</i>)</span></th>
      <th><span>Prédicat (<i>y</i>)</span></th>
    </tr>
    <tr class="colonnes">
      <th></th>
      <th></th>
      <th>Âge</th>
      <th>Sexe</th>
      <th>Diagnostic</th>
      <th>Biologie</th>
      <th class="cible">Risque de décès</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th rowspan="4" class="axe-observations"><span>Observations (<i>patients</i>)</span></th>
      <th>Patient 1</th><td>72</td><td>H</td><td>Insuffisance cardiaque</td><td>BNP 1 250</td><td class="cible">82 %</td>
    </tr>
    <tr><th>Patient 2</th><td>45</td><td>F</td><td>Diabète de type 2</td><td>HbA1c 7,2 %</td><td class="cible">6 %</td></tr>
    <tr><th>Patient 3</th><td>81</td><td>F</td><td>Pneumopathie</td><td>CRP 180</td><td class="cible">47 %</td></tr>
    <tr><th>Patient 4</th><td>63</td><td>H</td><td>Cancer du poumon</td><td>Albumine 28</td><td class="cible">35 %</td></tr>
  </tbody>
</table>

<div class="formule-ml">

$$
\hat{y} = f(x_1, \dots, x_n)
$$

</div>

---
surtitre: Exploitation · Modèle de langage
---

# Interroger l’EDS en langage naturel

L’**annotation des tables** et un **moteur SQL rapide** permettent à un modèle de langage d’interroger l’EDS en langage naturel.

<div class="centre-schema">
  <SchemaLlm />
</div>

<p class="note-bas">Source : <a href="https://clickhouse.com/blog/agenthouse-demo-clickhouse-llm-mcp#introducing-agenthouse" target="_blank">ClickHouse : AgentHouse</a></p>

---
surtitre: Exploitation · Modèle de langage
---

# Une boucle agentique pour les études

Découper une étude en **étapes**, chacune confiée à un **agent LLM** spécialisé par des **skills**.

<div class="centre-schema">
  <SchemaPrompts />
</div>

<p class="note-bas">Processus à l’étude au CHRU de Brest, en cours de publication. Inspiré du workflow de <a href="https://github.com/mattpocock" target="_blank">Matt Pocock</a>.</p>

---
surtitre: Conclusion
clicks: 5
---

# Ce qu’il faut retenir : sans données, pas d’IA

<div class="metiers conclusion">
  <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span>Les EDS sont <strong>jeunes</strong> et <strong>en construction</strong>.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span>L’essor de l’<strong>intelligence artificielle</strong> remet les EDS au premier plan.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span>Très peu d’EDS sont à l’<strong>état de l’art</strong> technologique.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span>Une forte <strong>dette technologique</strong>, liée à la vétusté des logiciels.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 5].includes($clicks) }"><span>Les établissements de santé doivent <strong>monter en compétence</strong>.</span></div>
</div>
