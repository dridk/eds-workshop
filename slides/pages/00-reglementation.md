---
surtitre: Réglementation
clicks: 3
---

# Le cadre juridique général

<div class="metiers">
  <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">RGPD</span><span>Règlement européen (2018) qui encadre l’usage des <b>données personnelles</b> et garantit les droits des personnes.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">CNIL</span><span>Autorité française indépendante qui <b>contrôle</b> le respect de ces règles et peut <b>sanctionner</b>.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Référentiel EDS</span><span>Cadre publié par la CNIL (2021) qui fixe les <b>règles à respecter</b> pour un EDS<br>(finalités, données, sécurité, droits des patients).</span></div>
</div>

<div class="formalites">
  <div class="formalites-question">L’EDS est-il conforme au <b>référentiel EDS</b> ?</div>
  <div class="formalites-branche"><span class="formalites-reponse">Oui</span><Fleche taille="64" /></div>
  <div class="flux-case">Déclaration de <b>conformité</b> à la CNIL</div>
  <div class="formalites-branche"><span class="formalites-reponse">Non</span><Fleche taille="64" /></div>
  <div class="flux-case">Demande d’<b>autorisation</b> à la CNIL</div>
</div>

---
surtitre: Réglementation · Référentiel CNIL
clicks: 4
---

# Le champ d’application du référentiel

<div class="deux-colonnes">
  <div>
    <p class="libelle">Couvert</p>
    <div class="metiers liste">
      <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span>Les EDS fondés sur une <b>mission d’intérêt public</b>.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span>Un établissement privé, s’il exerce une mission d’intérêt public.</span></div>
    </div>
  </div>
  <div>
    <p class="libelle">Exclu</p>
    <div class="metiers liste">
      <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span>Une société privée fondée sur son intérêt légitime.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span>Un EDS apparié avec la base principale du SNDS.</span></div>
    </div>
  </div>
</div>

<p class="conclusion"><b>Attention :</b> seule la constitution de l’EDS est couverte. Chaque projet nécessite sa propre autorisation (MR-004).</p>

<p class="note-bas"><b>MR-004 :</b> méthodologie de référence de la CNIL pour les recherches n’impliquant pas la personne humaine (réutilisation de données déjà collectées), à laquelle on se déclare conforme au lieu de demander une autorisation.</p>

---
surtitre: Réglementation · Référentiel CNIL
clicks: 6
---

# Les finalités

<div class="deux-colonnes">
  <div>
    <p class="libelle">Autorisées</p>
    <div class="metiers liste">
      <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span>Recherche en santé.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span>Pilotage de l’activité.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span>Qualité de l’information médicale et du codage.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span>Outil d’aide au diagnostic.</span></div>
    </div>
  </div>
  <div>
    <p class="libelle">Interdites</p>
    <div class="metiers liste">
      <div class="metier-ligne" :class="{ estompe: ![0, 5].includes($clicks) }"><span>Promotion commerciale de produits de santé.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 6].includes($clicks) }"><span>Calcul d’un risque pour un assureur.</span></div>
    </div>
  </div>
</div>

---
surtitre: Réglementation · Référentiel CNIL
clicks: 2
---

# La gouvernance

<div class="metiers gouvernance-comites">
  <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Comité de pilotage</span><span>Fixe les orientations stratégiques.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Comité scientifique et éthique</span><span>Rend un avis sur <b>chaque projet</b>.</span></div>
</div>


---
surtitre: Réglementation · Référentiel CNIL
clicks: 4
---

# Les données

<div class="metiers">
  <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Minimisation</span><span>Seules les données nécessaires sont collectées dans l’EDS.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Accès limité</span><span>Seules les données nécessaires à une étude sont accessibles.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Conservation</span><span>Les données sont conservées <b>20 ans</b> maximum.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="metier">Sécurité</span><span>Les données identifiantes sont séparées logiquement ou physiquement des données de santé pseudonymisées.</span></div>
</div>

---
surtitre: Réglementation · Référentiel CNIL
clicks: 3
---

# L’information et les droits des personnes

<div class="metiers droits-personnes">
  <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Information individuelle</span><span>Lors de l’hospitalisation du patient, dans le <b>livret d’accueil</b>.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Portail de transparence</span><span>Liste les <b>projets menés</b> sur l’EDS. Peut remplacer l’information individuelle quand celle-ci est impossible.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Droit d’opposition</span><span>Le patient peut s’opposer <b>à tout moment</b> à la réutilisation de ses données.</span></div>
</div>

---
surtitre: Réglementation · Référentiel CNIL
clicks: 4
---

# La sécurité

<div class="metiers">
  <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Bulle sécurisée</span><span>Chaque projet est conduit dans un environnement cloisonné, isolé du reste du système d’information.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Accès restreint</span><span>Authentification forte et accès aux seules données nécessaires au projet.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Traçabilité</span><span>Journalisation des accès et des actions, audits réguliers.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="metier">Chiffrement</span><span>Données chiffrées au repos et en transit, selon des méthodes conformes à l’état de l’art.</span></div>
</div>
