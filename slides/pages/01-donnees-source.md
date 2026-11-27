---
layout: cover
background: /wallpaper.png
---

# Données source

<p class="sous-titre-cover">Comprendre les données hospitalières.</p>

---
surtitre: Données source
clicks: 8
---

# Des silos de données

Chaque métier utilise son propre logiciel, adossé à une **base de données** indépendante.

<div class="metiers">
  <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Radiologie</span><span>Serveur d’imagerie médicale (PACS)</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Biologiste</span><span>Système d’Information de Laboratoire (SIL)</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Administratif</span><span>Gestion Administrative des Malades (GAM)</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="metier">Clinicien</span><span>Dossier Patient Informatisé (DPI)</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 5].includes($clicks) }"><span class="metier">Urgences</span><span>Logiciel SAU (Service d’Accueil des Urgences)</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 6].includes($clicks) }"><span class="metier">Pharmacie</span><span>Logiciel d’administration et de prescription</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 7].includes($clicks) }"><span class="metier">Médico-éco</span><span>Logiciel de codage PMSI</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 8].includes($clicks) }"><span class="metier">Et d’autres</span><span>Ophtalmologie, génétique, brancardage, transfusion, chimiothérapie…</span></div>
</div>

---
surtitre: Données source
---

# Interopérabilité

Les silos échangent des messages en **temps réel** via un **EAI**\* central qui joue le rôle de routeur.

<SchemaEai />

<p class="note-bas">* EAI : <i>Enterprise Application Integration</i></p>

---
surtitre: Données source
---

# Formats et protocoles d’échange

<div class="deux-colonnes echanges">
  <div>
    <p class="libelle">Standards</p>
    <div class="metiers">
      <div class="metier-ligne"><span class="metier">HL7</span><span>International, le plus répandu</span></div>
      <div class="metier-ligne"><span class="metier">CDA</span><span>Documents cliniques (HL7)</span></div>
      <div class="metier-ligne"><span class="metier">HPRIM</span><span>Biologie, standard français</span></div>
      <div class="metier-ligne"><span class="metier">DICOM</span><span>Imagerie, standard international</span></div>
      <div class="metier-ligne"><span class="metier">PN13</span><span>Pharmacie, standard français</span></div>
    </div>
    <p class="libelle protocoles">Protocoles de transport</p>
    <div class="metiers">
      <div class="metier-ligne"><span class="metier">MLLP</span><span>Flux HL7 en continu sur TCP</span></div>
      <div class="metier-ligne"><span class="metier">Socket</span><span>Connexion TCP directe</span></div>
      <div class="metier-ligne"><span class="metier">FTP / SFTP</span><span>Dépôt de fichiers</span></div>
      <div class="metier-ligne"><span class="metier">HTTP</span><span>Web services (REST, SOAP)</span></div>
    </div>
  </div>
  <div class="exemple-code">
    <p class="libelle">Exemple : résultat de NFS en HPRIM</p>
<pre class="bloc-code code-hprim">H|~^\&|||LABO||ORU|||DPI||P|H2.2|20261123
P|1||123456||DUPONT^JEAN||19650412|M
OBR|1|||NFS^Numération formule sanguine
OBX|1|NM|HB^Hémoglobine||13.8|g/dL|13-17|N
OBX|2|NM|LEUCO^Leucocytes||7.2|G/L|4-10|N
OBX|3|NM|PLAQ^Plaquettes||245|G/L|150-400|N
OBX|4|NM|HT^Hématocrite||41|%|40-52|N
OBX|5|NM|VGM^VGM||89|fL|80-100|N
L|1|||8</pre>
  </div>
</div>

---
surtitre: Données source
---

# Patient, séjour, mouvement

Trois notions présentes à l’identique dans tous les logiciels.

<div class="metiers niveaux">
  <div class="metier-ligne"><span class="metier">Patient</span><span>Un patient à l’hôpital est identifié par son <b>IPP</b>.</span></div>
  <div class="metier-ligne"><span class="metier">Séjour</span><span>Une venue à l’hôpital est identifiée par son <b>IEP</b>.</span></div>
  <div class="metier-ligne"><span class="metier">Mouvement</span><span>Un passage dans une unité lors d’un séjour <b> UF </b>.</span></div>
</div>

<FrisePatient />

<p class="note-bas">IPP : Identifiant Permanent du Patient · IEP : Identifiant d’Épisode Patient</p>

---
surtitre: Données source
clicks: 2
---

# Types de données

<div class="deux-colonnes types-donnees">
  <div :class="{ estompe: ![0, 1].includes($clicks) }">
    <p class="libelle">Données structurées</p>
    <div class="metiers">
      <div class="metier-ligne"><span class="metier">Un tableau de données (SQL, CSV)</span></div>
    </div>
    <table class="exemple-tableau">
      <thead><tr><th>IPP</th><th>Date</th><th>Examen</th><th>Valeur</th><th>Unité</th></tr></thead>
      <tbody>
        <tr><td>123456</td><td>23/11/2026</td><td>Hémoglobine</td><td>13.8</td><td>g/dL</td></tr>
        <tr><td>123456</td><td>23/11/2026</td><td>Leucocytes</td><td>7.2</td><td>G/L</td></tr>
        <tr><td>123456</td><td>23/11/2026</td><td>Plaquettes</td><td>245</td><td>G/L</td></tr>
        <tr><td>784512</td><td>24/11/2026</td><td>Créatinine</td><td>92</td><td>µmol/L</td></tr>
      </tbody>
    </table>
  </div>
  <div :class="{ estompe: ![0, 2].includes($clicks) }">
    <p class="libelle">Données non structurées</p>
    <div class="metiers">
      <div class="metier-ligne"><span class="metier">Un compte rendu médical</span></div>
    </div>
    <div class="exemple-cr">
      <p>Patient de 61 ans admis aux urgences pour douleur thoracique constrictive apparue au repos, irradiant dans le bras gauche, depuis environ 2 heures.</p>
      <p>Antécédents : HTA traitée, tabagisme sevré depuis 5 ans. Pas d’allergie connue.</p>
      <p>ECG : sus-décalage du segment ST en territoire inférieur. Troponine élevée.</p>
      <p>Conclusion : syndrome coronarien aigu. Transfert en cardiologie pour coronarographie.</p>
    </div>
  </div>
</div>

---
surtitre: Données source
---

# Des vocabulaires communs et standardisés

<div class="metiers terminologies">
  <div class="metier-ligne"><span class="metier"><span v-mark.circle="{ at: 1, color: '#d32f2f', padding: [8, 16] }">CIM-10</span></span><span>Diagnostics</span></div>
  <div class="metier-ligne"><span class="metier"><span v-mark.circle="{ at: 1, color: '#d32f2f', padding: [8, 16] }">CCAM</span></span><span>Actes médicaux</span></div>
  <div class="metier-ligne"><span class="metier">ORPHANET</span><span>Maladies rares</span></div>
  <div class="metier-ligne"><span class="metier">ATC</span><span>Médicaments</span></div>
  <div class="metier-ligne"><span class="metier">LOINC</span><span>Biologie</span></div>
  <div class="metier-ligne"><span class="metier">ADICAP</span><span>Anatomopathologie</span></div>
  <div class="metier-ligne"><span class="metier">SNOMED CT</span><span>Terminologie clinique, tous domaines</span></div>
</div>

---
surtitre: Données source
---

# La CIM-10 : les diagnostics

Les **diagnostics** posés pendant un séjour sont codés par le DIM (Département d’Information Médicale).

<div class="arbre-cim">
  <div class="cim-ligne" style="--n: 0"><span class="cim-niveau">Chapitre</span><div class="cim-noeud"><span class="cim-code">IX</span><span>Maladies de l’appareil circulatoire</span></div></div>
  <div class="cim-ligne" style="--n: 1"><span class="cim-niveau">Bloc</span><div class="cim-noeud"><span class="cim-code">I20-I25</span><span>Cardiopathies ischémiques</span></div></div>
  <div class="cim-ligne" style="--n: 2"><span class="cim-niveau">Catégorie</span><div class="cim-noeud"><span class="cim-code">I24</span><span>Autres cardiopathies ischémiques aiguës</span></div></div>
  <div class="cim-ligne" style="--n: 3"><span class="cim-niveau">Code</span><div class="cim-noeud cible"><span class="cim-code">I24.9</span><span>Cardiopathie ischémique aiguë, sans précision</span></div></div>
</div>

<p class="note-bas">Explorer la CIM-10 : <a href="https://chu-brest.github.io/termose/" target="_blank">chu-brest.github.io/termose</a></p>

---
surtitre: Données source
---

# La CCAM : les actes médicaux

Les **actes** réalisés pendant un séjour sont codés par le DIM.

<div class="arbre-cim compact">
  <div class="cim-ligne" style="--n: 0"><span class="cim-niveau">Chapitre</span><div class="cim-noeud"><span class="cim-code">04</span><span>Appareil circulatoire</span></div></div>
  <div class="cim-ligne" style="--n: 1"><span class="cim-niveau">Sous-chapitre</span><div class="cim-noeud"><span class="cim-code">04.01</span><span>Actes diagnostiques sur l’appareil circulatoire</span></div></div>
  <div class="cim-ligne" style="--n: 2"><span class="cim-niveau">Paragraphe</span><div class="cim-noeud"><span class="cim-code">04.01.04</span><span>Radiographie de l’appareil circulatoire</span></div></div>
  <div class="cim-ligne" style="--n: 3"><span class="cim-niveau">Sous-paragraphe</span><div class="cim-noeud"><span class="cim-code">04.01.04.01</span><span>Artériographie coronaire [Coronarographie]</span></div></div>
  <div class="cim-ligne" style="--n: 4"><span class="cim-niveau">Acte</span><div class="cim-noeud cible"><span class="cim-code">DDQH006</span><span>Angiographie de pontage coronaire, par voie artérielle transcutanée</span></div></div>
</div>

<p class="note-bas">Explorer la CCAM : <a href="https://chu-brest.github.io/termose/" target="_blank">chu-brest.github.io/termose</a></p>

---
surtitre: Données source
clicks: 7
---

# Pourquoi ne pas interroger directement les bases sources ?

<div class="metiers limites">
  <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 6 && $clicks !== 1 }"><span class="metier">Performances</span><span>Bases conçues pour le soin, pas pour une analyse qui extrait des millions de lignes.</span></div>
  <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 6 && $clicks !== 2 }"><span class="metier">Données hétérogènes</span><span>Pas de cohérence globale pour requêter plusieurs sources en même temps.</span></div>
  <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 6 && $clicks !== 3 }"><span class="metier">Absence d’historique</span><span>Les flux en temps réel ne permettent pas de récupérer le passé.</span></div>
  <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 6 && $clicks !== 4 }"><span class="metier">Qualité variable</span><span>Saisies incomplètes, non corrigées.</span></div>
  <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 6 && $clicks !== 5 }"><span class="metier">Données de production</span><span>Faire planter une base de production est dangereux.</span></div>
  <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 6 && $clicks !== 6 }"><span class="metier">Pas de standardisation</span><span>Il faut un standard international (OMOP) pour échanger entre centres.</span></div>
</div>

<p v-click="7" class="conclusion">Solution : copier, nettoyer et standardiser les données de santé dans un entrepôt.</p>
