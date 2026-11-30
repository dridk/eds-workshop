---
layout: cover
---

# Architecture

<p class="sous-titre-cover">Construire un ETL en Python.</p>

---
surtitre: ETL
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

---
surtitre: ETL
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
surtitre: ETL
---

# Réceptionner les données : 2 méthodes

<SchemaReception />

---
surtitre: ETL
clicks: 7
---

# Push ou Pull : avantages et inconvénients

<div class="deux-colonnes push-pull">
  <div>
    <p class="libelle">Push : l’EAI est maître</p>
    <div class="metiers">
      <div class="metier-ligne" :class="{ estompe: ![0, 1, 7].includes($clicks) }"><span class="metier pour">Temps réel</span><span>La donnée arrive dès qu’elle est saisie.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 2, 7].includes($clicks) }"><span class="metier contre">Pas d’historique</span><span>Seuls les messages postérieurs au branchement.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 3, 7].includes($clicks) }"><span class="metier contre">Difficile à gérer</span><span>Flux continu, messages perdus, ordre d’arrivée.</span></div>
    </div>
  </div>
  <div>
    <p class="libelle">Pull : l’EDS est maître</p>
    <div class="metiers">
      <div class="metier-ligne" :class="{ estompe: ![0, 4, 7].includes($clicks) }"><span class="metier pour">Historique complet</span><span>Toute la base est accessible, depuis le début.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 5, 7].includes($clicks) }"><span class="metier pour">Facile à gérer</span><span>Une requête SQL, rejouable à volonté.</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 6, 7].includes($clicks) }"><span class="metier contre">Différé</span><span>Par lots, souvent la nuit (J-1).</span></div>
    </div>
  </div>
</div>

<p v-click="7" class="conclusion">En pratique, la recherche n’a pas besoin du temps réel. Mais les deux méthodes se combinent.</p>

---
surtitre: ETL
---

# L’architecture en médaillon

<div class="medaillon">
  <div class="flux-colonne">
    <p class="libelle">Source</p>
    <div class="source-ligne"><div class="flux-case source-donnees">BDD<span class="mode">batch</span></div><Fleche taille="64" :angle="30" /></div>
    <div class="source-ligne"><div class="flux-case source-donnees">EAI<span class="mode">temps réel</span></div><Fleche taille="64" :angle="-30" /></div>
  </div>
  <div class="medaillon-eds">
    <p class="libelle">EDS</p>
    <div class="couches">
      <div v-click="1" class="couche">
        <p class="couche-nom bronze"><ph-medal-fill class="medaille" />Bronze</p>
        <p class="couche-titre">Données brutes</p>
        <p>Copie fidèle des sources, au format <b class="bleu">Parquet</b> sur du stockage <b class="bleu">S3</b>.</p>
      </div>
      <Fleche v-click="2" taille="48" />
      <div v-click="2" class="couche">
        <p class="couche-nom silver"><ph-medal-fill class="medaille" />Silver</p>
        <p class="couche-titre">Données nettoyées</p>
        <p>Corrigées, standardisées, dans un <b class="bleu">SGBD analytique</b>.</p>
      </div>
      <Fleche v-click="3" taille="48" />
      <div v-click="3" class="couche">
        <p class="couche-nom gold"><ph-medal-fill class="medaille" />Gold</p>
        <p class="couche-titre">Données livrées</p>
        <p>Jeux de données prêts à l’emploi (<b class="bleu">datamart</b>).</p>
      </div>
    </div>
  </div>
  <Fleche taille="64" />
  <div class="flux-colonne">
    <p class="libelle">Usages</p>
    <div class="flux-case">Dashboard</div>
    <div class="flux-case">Cohorte</div>
    <div class="flux-case">Data science</div>
    <div class="flux-case">Statistique</div>
  </div>
</div>

---
surtitre: ETL · Format de stockage
clicks: 8
---

# Le format Parquet <img class="titre-logo" src="/logos/parquet.svg" alt="" />

<div class="deux-colonnes parquet">
  <div class="metiers">
    <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 5 && $clicks !== 1 }"><span class="metier">Compressé</span><span>5 à 10 fois plus léger qu’un CSV.</span></div>
    <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 5 && $clicks !== 2 }"><span class="metier">Rapide</span><span>On ne lit que les colonnes utiles.</span></div>
    <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 5 && $clicks !== 3 }"><span class="metier">Typé</span><span>Le schéma est stocké avec les données.</span></div>
    <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 5 && $clicks !== 4 }"><span class="metier">Requêtable</span><span>Directement en SQL, sans base de données.</span></div>
    <div class="metier-ligne" :class="{ estompe: $clicks >= 1 && $clicks <= 5 && $clicks !== 5 }"><span class="metier">Standard</span><span>Format ouvert, lu par tous les outils.</span></div>
  </div>
  <SchemaParquet :etape="Math.max(0, $clicks - 5)" />
</div>

---
surtitre: ETL · Format de stockage
clicks: 4
---

# Base transactionnelle ou analytique

Mais un fichier Parquet n’a pas les propriétés d’un SGBD classique : ni serveur, ni garanties ACID<sup class="appel">3</sup>.

<div class="deux-colonnes oltp-olap">
  <div>
    <p class="libelle">OLTP<sup>1</sup> : base de données <b>T</b>ransactionnelle</p>
    <div class="metiers">
      <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Stockage</span><span>Orienté ligne</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Usage</span><span>Optimisé pour l’ajout et la suppression</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Requête</span><span>INSERT, UPDATE</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="metier">Exemples</span><span class="bases"><span class="base"><img src="/logos/postgresql.svg" alt="" />PostgreSQL</span><span class="base"><img src="/logos/mysql.svg" alt="" />MySQL</span><span class="base"><img src="/logos/oracle.svg" alt="" />Oracle</span></span></div>
    </div>
  </div>
  <div>
    <p class="libelle">OLAP<sup>2</sup> : base de données <b>A</b>nalytique</p>
    <div class="metiers">
      <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Stockage</span><span>Orienté colonne</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Usage</span><span>Optimisé pour des millions de lignes</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Requête</span><span>SELECT</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="metier">Exemples</span><span class="bases"><span class="base"><img src="/logos/clickhouse.svg" alt="" />ClickHouse</span><span class="base"><img src="/logos/starrocks.svg" alt="" />StarRocks</span><span class="base"><img src="/logos/doris.svg" alt="" />Doris</span></span></div>
    </div>
  </div>
</div>

<p class="note-bas"><sup>1</sup> OnLine Transaction Processing<br><sup>2</sup> OnLine Analytical Processing<br><sup>3</sup> Atomicité, Cohérence, Isolation, Durabilité</p>

---
surtitre: ETL · Transformation
clicks: 9
---

# Exemples de transformations

<div class="metiers transformations">
  <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Correction</span><span>Valeurs aberrantes : température à 378 °C.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Dédoublonnage</span><span>Fusionner les IPP d’un même patient.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Normalisation</span><span>Toutes les unités en µg/L, pas en nmol/L.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="metier">Terminologies</span><span>Traduire les codes locaux vers LOINC, CIM-10, ATC…</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 5].includes($clicks) }"><span class="metier">Pseudonymisation</span><span>Remplacer l’IPP, retirer les noms, décaler les dates.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 6].includes($clicks) }"><span class="metier">Extraction NLP</span><span>Extraire la consommation de tabac depuis un compte rendu.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 7].includes($clicks) }"><span class="metier">Modèle commun</span><span>Ranger chaque donnée dans le schéma cible (OMOP).</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 8, 9].includes($clicks) }"><span class="metier"><span v-mark.circle="{ at: 9, color: '#d32f2f', padding: [8, 16] }">Annotation</span></span><span>Documentation des tables et des colonnes !</span></div>
</div>

---
surtitre: ETL · Transformation
---

# Anonymisation vs pseudonymisation

<div class="deux-colonnes push-pull">
  <div>
    <p class="libelle bleu">Anonymisation : <span v-mark.underline="{ at: 1, color: '#d32f2f' }">irréversible</span></p>
    <div class="metiers">
      <div class="metier-ligne"><span>Impossible de réidentifier le patient.</span></div>
      <div class="metier-ligne"><span>Hors RGPD : les données ne sont plus personnelles.</span></div>
    </div>
  </div>
  <div>
    <p class="libelle bleu">Pseudonymisation : <span v-mark.underline="{ at: 2, color: '#d32f2f' }">réversible</span></p>
    <div class="metiers">
      <div class="metier-ligne"><span>Réidentification possible par croisement.</span></div>
      <div class="metier-ligne"><span>Soumise au RGPD : les données restent personnelles.</span></div>
    </div>
  </div>
</div>

<div v-click="3" class="methodes-anonymisation">
  <p class="conclusion">Deux méthodes d’anonymisation</p>
  <div class="metiers">
    <div class="metier-ligne"><span class="metier">Differential privacy</span><span>On ajoute du bruit dans les données (formalisme mathématique sous-jacent).</span></div>
    <div class="metier-ligne"><span class="metier">Données synthétiques</span><span>On génère des données ayant les mêmes propriétés statistiques.</span></div>
  </div>
</div>

---
surtitre: ETL · Transformation
---

# À vous !

Essayer de **pseudonymiser** un compte rendu avec le package **unpii**.

<pre class="bloc-code grand"><span class="c-cle">import</span> unpii
<span> </span>
text = <span class="c-cle">"Dr Martin au 06 12 34 56 78, email: martin@chu-brest.fr"</span>
<span> </span>
<span class="c-sec"># Pseudonymiser avec des balises (par défaut)</span>
unpii.anonymize(text)</pre>

<p class="note-bas">Dépôt : <a href="https://github.com/dridk/unpii" target="_blank">github.com/dridk/unpii</a></p>

---
surtitre: ETL · Transformation
clicks: 4
---

# Comment faire ?

Détecter dans les textes suivants si le **patient** a fait une **épilepsie**.

<div class="metiers">
  <span class="phrase" :class="{ estompe: ![0, 1].includes($clicks) }">« Mr Dupond, 22 ans, hospitalisé pour épilepsie. »</span>
  <span class="phrase" :class="{ estompe: ![0, 2].includes($clicks) }">« Mr Richard n’a pas eu d’épilepsie. »</span>
  <span class="phrase" :class="{ estompe: ![0, 3].includes($clicks) }">« Mr Alfred déclare que son père avait de l’épilepsie. »</span>
  <span class="phrase" :class="{ estompe: ![0, 4].includes($clicks) }">« Mr Foldy déclare avoir rêvé faire une épilepsie sur le dos d’une autruche. »</span>
</div>

---
surtitre: ETL · Transformation
clicks: 7
---

# Utilisation des modèles de langage

<div class="deux-colonnes exercice llm-code llm-resultat">
<pre class="bloc-code"><span class="ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="c-cle">from</span> pydantic <span class="c-cle">import</span> BaseModel, Field</span>
<span> </span>
<span class="ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="c-cle">class</span> Maladie(BaseModel):</span>
<span class="ligne" :class="{ estompe: ![0, 2].includes($clicks) }">    <span class="c-sec">"""Une maladie et son contexte"""</span></span>
<span class="ligne" :class="{ estompe: ![0, 3].includes($clicks) }">    nom: str = Field(description=<span class="c-cle">"Nom de la maladie"</span>)</span>
<span class="ligne" :class="{ estompe: ![0, 3].includes($clicks) }">    negation: bool = Field(description=<span class="c-cle">"Vrai si niée"</span>)</span>
<span class="ligne" :class="{ estompe: ![0, 3].includes($clicks) }">    famille: bool = Field(description=<span class="c-cle">"Vrai si chez un proche"</span>)</span>
<span> </span>
<span class="ligne" :class="{ estompe: ![0, 4].includes($clicks) }">text = <span class="c-cle">"""J’ai vu en consultation Mr Claude pour une</span></span>
<span class="ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="c-cle">endocardite compliquée d’une septicémie. Ce patient</span></span>
<span class="ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="c-cle">n’a pas de diabète ni d’hypertension artérielle.</span></span>
<span class="ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="c-cle">Son père a eu un infarctus du myocarde."""</span></span>
<span> </span>
<span class="ligne" :class="{ estompe: ![0, 5].includes($clicks) }"><span class="c-sec"># Prompt « chaîne de pensée »</span></span>
<span class="ligne" :class="{ estompe: ![0, 5].includes($clicks) }">model = dspy.ChainOfThought(MaladieSignature)</span>
<span> </span>
<span class="ligne" :class="{ estompe: ![0, 6].includes($clicks) }"><span class="c-sec"># Extraction des maladies</span></span>
<span class="ligne" :class="{ estompe: ![0, 6].includes($clicks) }">maladies = model(text=text).maladies</span></pre>
<pre v-click="7" class="bloc-code">{<span class="c-cle">"nom"</span>: "endocardite",
 <span class="c-cle">"negation"</span>: false, <span class="c-cle">"famille"</span>: false}
<span> </span>
{<span class="c-cle">"nom"</span>: "septicémie",
 <span class="c-cle">"negation"</span>: false, <span class="c-cle">"famille"</span>: false}
<span> </span>
{<span class="c-cle">"nom"</span>: "diabète",
 <span class="c-cle">"negation"</span>: true, <span class="c-cle">"famille"</span>: false}
<span> </span>
{<span class="c-cle">"nom"</span>: "hypertension artérielle",
 <span class="c-cle">"negation"</span>: true, <span class="c-cle">"famille"</span>: false}
<span> </span>
{<span class="c-cle">"nom"</span>: "infarctus du myocarde",
 <span class="c-cle">"negation"</span>: false, <span class="c-cle">"famille"</span>: true}</pre>
</div>

---
surtitre: ETL · Transformation
clicks: 7
---

# Polars et DuckDB

<div class="deux-colonnes outils">
  <div class="outil" :class="{ estompe: $clicks >= 6 }">
    <img class="outil-logo" src="/logos/polars.svg" alt="Polars" />
    <p class="libelle">Des DataFrames, en Python</p>
<pre class="bloc-code"><span class="ligne" :class="{ estompe: ![0, 1, 6].includes($clicks) }"><span class="c-cle">import</span> polars <span class="c-cle">as</span> pl</span>
<span class="ligne" :class="{ estompe: ![0, 2, 6].includes($clicks) }"><span class="c-sec"># Lire depuis une base source</span></span>
<span class="ligne" :class="{ estompe: ![0, 2, 6].includes($clicks) }">df = pl.read_database(</span>
<span class="ligne" :class="{ estompe: ![0, 2, 6].includes($clicks) }">    <span class="c-cle">"SELECT * FROM biologie.resultat"</span>, conn</span>
<span class="ligne" :class="{ estompe: ![0, 2, 6].includes($clicks) }">)</span>
<span class="ligne" :class="{ estompe: ![0, 3, 4, 6].includes($clicks) }"><span class="c-sec"># Transformer</span></span>
<span class="ligne" :class="{ estompe: ![0, 3, 4, 6].includes($clicks) }">df = (</span>
<span class="ligne" :class="{ estompe: ![0, 3, 6].includes($clicks) }">    df.filter(pl.col(<span class="c-cle">"valeur"</span>).is_not_null())</span>
<span class="ligne" :class="{ estompe: ![0, 4, 6].includes($clicks) }">      .with_columns(</span>
<span class="ligne" :class="{ estompe: ![0, 4, 6].includes($clicks) }">          pl.col(<span class="c-cle">"date"</span>).str.to_datetime()</span>
<span class="ligne" :class="{ estompe: ![0, 4, 6].includes($clicks) }">      )</span>
<span class="ligne" :class="{ estompe: ![0, 3, 4, 6].includes($clicks) }">)</span>
<span class="ligne" :class="{ estompe: ![0, 5, 6].includes($clicks) }"><span class="c-sec"># Charger</span></span>
<span class="ligne" :class="{ estompe: ![0, 5, 6].includes($clicks) }">df.write_parquet(<span class="c-cle">"s3://bronze/biologie.parquet"</span>)</span></pre>
  </div>
  <div class="outil" :class="{ estompe: $clicks >= 1 && $clicks <= 5 }">
    <img class="outil-logo" src="/logos/duckdb.svg" alt="DuckDB" />
    <p class="libelle">Du SQL, sans serveur</p>
<pre class="bloc-code"><span class="ligne" :class="{ estompe: ![0, 6].includes($clicks) }"><span class="c-cle">import</span> duckdb</span>
<span class="ligne" :class="{ estompe: ![0, 7].includes($clicks) }">duckdb.sql(<span class="c-cle">"""</span></span>
<span class="ligne" :class="{ estompe: ![0, 7].includes($clicks) }"><span class="c-cle">    COPY (</span></span>
<span class="ligne" :class="{ estompe: ![0, 7].includes($clicks) }"><span class="c-cle">        SELECT strptime(date, '%Y-%m-%d')</span></span>
<span class="ligne" :class="{ estompe: ![0, 7].includes($clicks) }"><span class="c-cle">        FROM oracle.biologie.resultat</span></span>
<span class="ligne" :class="{ estompe: ![0, 7].includes($clicks) }"><span class="c-cle">        WHERE valeur IS NOT NULL</span></span>
<span class="ligne" :class="{ estompe: ![0, 7].includes($clicks) }"><span class="c-cle">    ) TO 's3://bronze/biologie.parquet'</span></span>
<span class="ligne" :class="{ estompe: ![0, 7].includes($clicks) }"><span class="c-cle">"""</span>)</span></pre>
  </div>
</div>

---
surtitre: ETL · Transformation
clicks: 2
---

# Apache Arrow : un format commun en mémoire

<div class="deux-colonnes arrow-cote">
<div class="arrow-schema">
  <div class="flux-case arrow-polars">Polars</div>
  <span class="arrow-echange arrow-g">⇅</span>
  <BlocPlein class="arrow-centre" titre="Arrow" />
  <span class="arrow-echange arrow-d">⇄</span>
  <div class="flux-case arrow-duckdb">DuckDB</div>
  <span class="arrow-echange arrow-b">⇅</span>
  <div class="flux-case arrow-parquet">Parquet</div>
</div>
<pre class="bloc-code arrow-code"><span class="ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="c-sec"># DuckDB lit directement un DataFrame Polars</span></span>
<span class="ligne" :class="{ estompe: ![0, 1].includes($clicks) }">duckdb.sql(<span class="c-cle">"SELECT * FROM df"</span>)</span>
<span class="ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="c-sec"># et renvoie un DataFrame Polars</span></span>
<span class="ligne" :class="{ estompe: ![0, 2].includes($clicks) }">df = duckdb.sql(<span class="c-cle">"SELECT * FROM 'test.parquet'"</span>).pl()</span></pre>
</div>

---
surtitre: ETL · Transformation
clicks: 2
---

# À vous !

Retrouver toutes les **personnes décédées** dont le nom est **HALLIDAY**, avec Polars puis avec DuckDB.

<pre class="bloc-code exercice-url">url = <span class="c-cle">"https://data-pipeline-open.s3.sbg.io.cloud.ovh.net/deces/deces.parquet"</span></pre>

<div class="deux-colonnes outils exercice">
  <div v-click="1" class="outil">
    <img class="outil-logo" src="/logos/polars.svg" alt="Polars" />
<pre class="bloc-code"><span class="c-cle">import</span> polars <span class="c-cle">as</span> pl
df = (
    pl.scan_parquet(url)
      .filter(pl.col(<span class="c-cle">"nom"</span>) == <span class="c-cle">"HALLIDAY"</span>)
      .collect()
)</pre>
  </div>
  <div v-click="2" class="outil">
    <img class="outil-logo" src="/logos/duckdb.svg" alt="DuckDB" />
<pre class="bloc-code"><span class="c-cle">import</span> duckdb
df = duckdb.sql(<span class="c-cle">f"""</span>
<span class="c-cle">    SELECT * FROM '{url}'</span>
<span class="c-cle">    WHERE nom = 'HALLIDAY'</span>
<span class="c-cle">"""</span>).pl()</pre>
  </div>
</div>

<p class="note-bas">Source : <a href="https://www.data.gouv.fr/datasets/agregation-des-fichiers-des-personnes-decedees" target="_blank">data.gouv.fr · Agrégation des fichiers des personnes décédées</a></p>

---
surtitre: ETL · Format de stockage
clicks: 2
---

# Le partitionnement

À partir de la table des **décès**, partitionner les données **par année** de décès.

<pre class="bloc-code exercice-url">url = <span class="c-cle">"https://data-pipeline-open.s3.sbg.io.cloud.ovh.net/deces/deces.parquet"</span></pre>

<div class="deux-colonnes outils exercice">
  <div v-click="1" class="outil">
    <p class="libelle">Arborescence attendue</p>
<pre class="bloc-code">deces/
├── <span class="c-cle">annee=1970/</span>
│   └── data_0.parquet
├── <span class="c-cle">annee=1971/</span>
│   └── data_0.parquet
├── <span class="c-sec">…</span>
└── <span class="c-cle">annee=2025/</span>
    └── data_0.parquet</pre>
  </div>
  <div v-click="2" class="outil">
    <img class="outil-logo" src="/logos/duckdb.svg" alt="DuckDB" />
<pre class="bloc-code"><span class="c-sec"># Lire toutes les partitions d’un coup</span>
duckdb.sql(<span class="c-cle">"""</span>
<span class="c-cle">    SELECT * FROM 'deces/*/*.parquet'</span>
<span class="c-cle">"""</span>)</pre>
  </div>
</div>

---
surtitre: ETL · Schéma
clicks: 4
---

# Le schéma en étoile

Les données sont vues comme un **signal** dans le temps et dans l’espace. Chaque table contient **4 clés de jointure**.

<SchemaEtoile :etape="$clicks" />

---
surtitre: ETL · Schéma
clicks: 3
---

# Interroger le schéma en étoile

<div class="requete-etoile">
  <p class="question-naturelle">« Sélectionne-moi tous les patients avec une ferritine > 50, traités par cétuximab (ATC) et avec un diagnostic de cancer colorectal (CIM-10). »</p>
<pre class="bloc-code" :class="{ cache: $clicks < 1 }"><span class="ligne" :class="{ cache: $clicks < 1 }"><span class="c-cle">SELECT DISTINCT</span> b.ipp</span>
<span class="ligne" :class="{ cache: $clicks < 1 }"><span class="c-cle">FROM</span> biologie b</span>
<span class="ligne" :class="{ cache: $clicks < 2 }"><span class="c-cle">JOIN</span> pharmacie p <span class="c-cle">ON</span> p.ipp = b.ipp</span>
<span class="ligne" :class="{ cache: $clicks < 3 }"><span class="c-cle">JOIN</span> diagnostic d <span class="c-cle">ON</span> d.ipp = b.ipp</span>
<span class="ligne" :class="{ cache: $clicks < 1 }"><span class="c-sec">-- Ferritine (LOINC) > 50</span></span>
<span class="ligne" :class="{ cache: $clicks < 1 }"><span class="c-cle">WHERE</span> b.code = <span class="c-cle">'2276-4'</span></span>
<span class="ligne" :class="{ cache: $clicks < 1 }">  <span class="c-cle">AND</span> b.valeur > 50</span>
<span class="ligne" :class="{ cache: $clicks < 2 }"><span class="c-sec">  -- Cétuximab (ATC)</span></span>
<span class="ligne" :class="{ cache: $clicks < 2 }">  <span class="c-cle">AND</span> p.code = <span class="c-cle">'L01FE01'</span></span>
<span class="ligne" :class="{ cache: $clicks < 3 }"><span class="c-sec">  -- Cancer colorectal (CIM-10)</span></span>
<span class="ligne" :class="{ cache: $clicks < 3 }">  <span class="c-cle">AND</span> d.code = <span class="c-cle">'C18.9'</span></span></pre>
</div>

---
surtitre: ETL · Schéma
---

# Le modèle OMOP

<img class="omop-schema" src="/images/omop-cdm.png" alt="Schéma du modèle OMOP CDM" />

<p class="note-bas">Source : <a href="https://documentation-snds.health-data-hub.fr/omop/" target="_blank">documentation-snds.health-data-hub.fr/omop</a></p>

---
surtitre: ETL · Schéma
clicks: 2
---

# OMOP : un vocabulaire standardisé

<p class="libelle">Un concept est défini par</p>

<div class="metiers omop-definition">
  <div class="metier-ligne"><span class="metier">Son domaine</span><span>Condition, Drug, Procedure, Measurement, Observation, Device, Specimen, Visit</span></div>
  <div class="metier-ligne"><span class="metier">Son vocabulaire</span><span>SNOMED, CIM-10, RxNorm, ATC, LOINC…</span></div>
  <div class="metier-ligne"><span class="metier">Son code</span><span>Le code dans ce vocabulaire.</span></div>
  <div class="metier-ligne"><span class="metier">Standard ou non</span><span>Seuls les concepts standards sont utilisés dans les tables OMOP.</span></div>
</div>

<p class="libelle omop-exemple-titre">Exemple</p>

<table class="omop-exemple">
  <thead><tr><th>Concept</th><th>Domaine</th><th>Vocabulaire</th><th>Code</th><th>Standard</th></tr></thead>
  <tbody>
    <tr v-click="1"><td>Paracétamol</td><td>Drug</td><td>RxNorm</td><td>161</td><td><b>Oui</b></td></tr>
    <tr v-click="1"><td>Paracétamol</td><td>Drug</td><td>ATC</td><td>N02BE01</td><td>Non</td></tr>
    <tr v-click="2"><td>Infarctus du myocarde</td><td>Condition</td><td>SNOMED</td><td>22298006</td><td><b>Oui</b></td></tr>
    <tr v-click="2"><td>Infarctus du myocarde</td><td>Condition</td><td>CIM-10</td><td>I21.9</td><td>Non</td></tr>
  </tbody>
</table>

<p class="note-bas">Explorer les concepts : <a href="https://athena.ohdsi.org" target="_blank">athena.ohdsi.org</a></p>

---
surtitre: ETL · Schéma
clicks: 1
---

# À vous !

Dans le fichier **omop.sqlite**, combien de **femmes** ont une **anémie** ?

<div v-click="1" class="exercice">
<pre class="bloc-code"><span class="c-cle">SELECT COUNT</span>(<span class="c-cle">DISTINCT</span> co.person_id)
<span class="c-cle">FROM</span> condition_occurrence co
<span class="c-cle">JOIN</span> person p <span class="c-cle">ON</span> p.person_id = co.person_id
<span class="c-cle">JOIN</span> concept c <span class="c-cle">ON</span> c.concept_id = co.condition_concept_id
<span class="c-cle">WHERE</span> c.vocabulary_id = <span class="c-cle">'SNOMED'</span>
  <span class="c-cle">AND</span> c.concept_code = <span class="c-cle">'271737000'</span>   <span class="c-sec">-- Anémie (concept_id 439777)</span>
  <span class="c-cle">AND</span> p.gender_concept_id = <span class="c-cle">8532</span>     <span class="c-sec">-- Femme</span></pre>
</div>

---
surtitre: ETL · Lineage
---

# Le data lineage

Chaque table est fabriquée à partir d’autres tables : on sait d’où vient chaque donnée.

<SchemaLineage />

---
surtitre: ETL · Lineage
clicks: 1
---

# Les outils d’orchestration ETL

<div class="outils-etl">
  <div class="outil-etl" v-mark.circle="{ at: 1, color: '#d32f2f', padding: [16, 32] }"><img src="/logos/dagster.png" alt="" /><span>Dagster</span></div>
  <div class="outil-etl"><img src="/logos/airflow.png" alt="" /><span>Airflow</span></div>
  <div class="outil-etl"><img src="/logos/nifi.svg" alt="" /><span>Apache NiFi</span></div>
  <div class="outil-etl"><img src="/logos/prefect.png" alt="" /><span>Prefect</span></div>
  <div class="outil-etl"><img src="/logos/mage.png" alt="" /><span>Mage</span></div>
  <div class="outil-etl"><img src="/logos/bruin.png" alt="" /><span>Bruin</span></div>
</div>

---
surtitre: ETL · Lineage
clicks: 3
---

# Mise en pratique : Dagster

<div class="deux-colonnes dagster">
<pre class="bloc-code"><span class="c-cle">import</span> dagster <span class="c-cle">as</span> dg
<span class="c-cle">import</span> polars <span class="c-cle">as</span> pl
<span class="c-sec"></span>
<span class="asset" :class="{ cache: $clicks < 1 }"><span class="c-cle">@dg.asset</span>
<span class="c-cle">def</span> bio_brut() -> pl.DataFrame:
    <span class="c-cle">return</span> pl.read_csv(<span class="c-cle">"sources/biologie.csv"</span>)</span>
<span class="c-sec"></span>
<span class="asset" :class="{ cache: $clicks < 2 }"><span class="c-cle">@dg.asset</span>
<span class="c-cle">def</span> measurement(bio_brut: pl.DataFrame) -> pl.DataFrame:
    ...  <span class="c-sec"># nettoyer, coder en LOINC</span></span>
<span class="c-sec"></span>
<span class="asset" :class="{ cache: $clicks < 3 }"><span class="c-cle">@dg.asset</span>
<span class="c-cle">def</span> dataset_diabete(measurement, visit_occurrence):
    ...  <span class="c-sec"># jeu de données gold</span></span></pre>
  <div class="metiers">
    <div class="metier-ligne"><span class="metier">@asset</span><span>Une fonction = une table.</span></div>
    <div class="metier-ligne"><span class="metier">Paramètres</span><span>Les tables dont elle dépend.</span></div>
    <div class="metier-ligne"><span class="metier">Lineage</span><span>Dagster dessine le graphe tout seul.</span></div>
  </div>
</div>

---
surtitre: ETL · Lineage
---

# À vous !

À partir des **données synthétiques hospitalières**, générer un **lineage** en utilisant **Dagster**, **DuckDB** et **Polars**. Créer un asset pour les **patients** (`patient.parquet`) et un pour les **diagnostics** (`diagnostic.parquet`).

<pre class="bloc-code exercice"><span class="c-sec"># Créer le projet Dagster</span>
uvx create-dagster@latest project eds
cd eds
source .venv/bin/activate
<span class="c-sec"># Ajouter les dépendances</span>
uv add polars duckdb pyarrow
<span class="c-sec"># Lancer l’interface web</span>
dg dev</pre>

<p class="note-bas">Dépôt : <a href="https://github.com/dridk/eds-workshop" target="_blank">github.com/dridk/eds-workshop</a></p>

<!--
TODO : diapo pas finie.
-->
