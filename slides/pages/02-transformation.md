---
layout: cover
class: titre-haut
background: /wallpaper.png
---

# ETL

<p class="sous-titre-cover">Extract · Transform · Load</p>

---
surtitre: ETL
---

# Réceptionner les données : 2 méthodes

<SchemaReception />

---
surtitre: ETL
---

# Push ou Pull : avantages et inconvénients

<div class="deux-colonnes push-pull">
  <div>
    <p class="libelle">Push : l’EAI est maître</p>
    <div class="metiers">
      <div class="metier-ligne"><span class="metier pour">Temps réel</span><span>La donnée arrive dès qu’elle est saisie.</span></div>
      <div class="metier-ligne"><span class="metier contre">Pas d’historique</span><span>Seuls les messages postérieurs au branchement.</span></div>
      <div class="metier-ligne"><span class="metier contre">Difficile à gérer</span><span>Flux continu, messages perdus, ordre d’arrivée.</span></div>
    </div>
  </div>
  <div>
    <p class="libelle">Pull : l’EDS est maître</p>
    <div class="metiers">
      <div class="metier-ligne"><span class="metier pour">Historique complet</span><span>Toute la base est accessible, depuis le début.</span></div>
      <div class="metier-ligne"><span class="metier pour">Facile à gérer</span><span>Une requête SQL, rejouable à volonté.</span></div>
      <div class="metier-ligne"><span class="metier contre">Différé</span><span>Par lots, souvent la nuit (J-1).</span></div>
    </div>
  </div>
</div>

<p v-click class="conclusion">En pratique, la recherche n’a pas besoin du temps réel. Mais les deux méthodes se combinent.</p>

---
surtitre: ETL
---

# L’architecture en médaillon

<div class="medaillon">
  <div class="flux-colonne">
    <p class="libelle">Origine</p>
    <div class="source-ligne"><div class="flux-case source-donnees">BDD<span class="mode">batch</span></div><Fleche taille="64" /></div>
    <div class="source-ligne"><div class="flux-case source-donnees">EAI<span class="mode">temps réel</span></div><Fleche taille="64" /></div>
  </div>
  <div class="medaillon-eds">
    <p class="libelle">EDS</p>
    <div class="couches">
      <div v-click="1" class="couche">
        <p class="couche-nom"><span class="pastille bronze" />Bronze</p>
        <p class="couche-titre">Données brutes</p>
        <p>Copie fidèle des sources, au format <b class="bleu">Parquet</b>.</p>
      </div>
      <Fleche v-click="2" taille="48" />
      <div v-click="2" class="couche">
        <p class="couche-nom"><span class="pastille silver" />Silver</p>
        <p class="couche-titre">Données nettoyées</p>
        <p>Corrigées, standardisées, dans un <b class="bleu">SGBD analytique</b>.</p>
      </div>
      <Fleche v-click="3" taille="48" />
      <div v-click="3" class="couche">
        <p class="couche-nom"><span class="pastille gold" />Gold</p>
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
surtitre: ETL
clicks: 6
---

# De bronze à silver : les transformations

<div class="metiers transformations">
  <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Correction</span><span>Valeurs aberrantes, saisies incomplètes, erreurs d’unité.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Dédoublonnage</span><span>Identito-vigilance : fusionner les IPP d’un même patient.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Normalisation</span><span>Un seul format pour les dates, les unités, les libellés.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="metier">Terminologies</span><span>Traduire les codes locaux vers LOINC, CIM-10, ATC…</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 5].includes($clicks) }"><span class="metier">Pseudonymisation</span><span>Remplacer l’IPP, retirer les noms, décaler les dates.</span></div>
  <div class="metier-ligne" :class="{ estompe: ![0, 6].includes($clicks) }"><span class="metier">Modèle commun</span><span>Ranger chaque donnée dans le schéma cible (OMOP).</span></div>
</div>

---
surtitre: ETL · Bronze
clicks: 3
---

# Le format Parquet

<div class="deux-colonnes parquet">
  <div class="metiers">
    <div class="metier-ligne"><span class="metier">Compressé</span><span>5 à 10 fois plus léger qu’un CSV.</span></div>
    <div class="metier-ligne"><span class="metier">Rapide</span><span>On ne lit que les colonnes utiles.</span></div>
    <div class="metier-ligne"><span class="metier">Typé</span><span>Le schéma est stocké avec les données.</span></div>
    <div class="metier-ligne"><span class="metier">Requêtable</span><span>Directement en SQL, sans base de données.</span></div>
    <div class="metier-ligne"><span class="metier">Standard</span><span>Format ouvert, lu par tous les outils.</span></div>
  </div>
  <SchemaParquet :etape="$clicks" />
</div>

---
surtitre: ETL · Silver
clicks: 4
---

# Base transactionnelle ou analytique

Mais un fichier Parquet n’a pas les propriétés d’un SGBD classique : ni serveur, ni garanties ACID<sup>3</sup>.

<div class="deux-colonnes oltp-olap">
  <div>
    <p class="libelle">OLTP<sup>1</sup> : pour le <b>T</b>ransactionnel</p>
    <div class="metiers">
      <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Stockage</span><span>Orienté ligne</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Usage</span><span>Optimisé pour l’ajout et la suppression</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Requête</span><span>INSERT, UPDATE</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="metier">Exemples</span><span>PostgreSQL, MySQL, Oracle</span></div>
    </div>
  </div>
  <div>
    <p class="libelle">OLAP<sup>2</sup> : pour l’<b>A</b>nalytique</p>
    <div class="metiers">
      <div class="metier-ligne" :class="{ estompe: ![0, 1].includes($clicks) }"><span class="metier">Stockage</span><span>Orienté colonne</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 2].includes($clicks) }"><span class="metier">Usage</span><span>Optimisé pour l’analyse de millions de lignes</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 3].includes($clicks) }"><span class="metier">Requête</span><span>SELECT</span></div>
      <div class="metier-ligne" :class="{ estompe: ![0, 4].includes($clicks) }"><span class="metier">Exemples</span><span>ClickHouse, StarRocks, Apache Doris</span></div>
    </div>
  </div>
</div>

<p class="note-bas"><sup>1</sup> OnLine Transaction Processing<br><sup>2</sup> OnLine Analytical Processing<br><sup>3</sup> Atomicité, Cohérence, Isolation, Durabilité</p>

---
surtitre: ETL · Silver
---

# Le schéma en étoile

Les données sont vues comme un **signal** dans le temps et dans l’espace. Chaque table contient **4 clés de jointure**.

<SchemaEtoile />

---
surtitre: ETL · Silver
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
surtitre: ETL · Silver
---

# Le modèle OMOP

Un modèle commun international (OHDSI) : la même étude tourne dans tous les centres qui l’adoptent.

<div class="metiers omop">
  <div class="metier-ligne"><span class="metier">Patient (IPP)</span><code>PERSON</code></div>
  <div class="metier-ligne"><span class="metier">Séjour (IEP)</span><code>VISIT_OCCURRENCE</code></div>
  <div class="metier-ligne"><span class="metier">Mouvement (UF)</span><code>VISIT_DETAIL</code></div>
  <div class="metier-ligne"><span class="metier">Diagnostic (CIM-10)</span><code>CONDITION_OCCURRENCE</code></div>
  <div class="metier-ligne"><span class="metier">Acte (CCAM)</span><code>PROCEDURE_OCCURRENCE</code></div>
  <div class="metier-ligne"><span class="metier">Biologie</span><code>MEASUREMENT</code></div>
  <div class="metier-ligne"><span class="metier">Médicament</span><code>DRUG_EXPOSURE</code></div>
</div>

<p class="note-bas">Chaque code source est aligné sur un concept standard de la table <code>CONCEPT</code> · <a href="https://ohdsi.github.io/CommonDataModel/" target="_blank">ohdsi.github.io/CommonDataModel</a></p>

---
surtitre: ETL
clicks: 2
---

# Le data lineage

Chaque table est fabriquée à partir d’autres tables : on sait d’où vient chaque donnée.

<SchemaLineage :etape="$clicks" />

---
surtitre: ETL
clicks: 7
---

# Le couteau suisse de la donnée : Polars et DuckDB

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
surtitre: ETL
---

# Apache Arrow : un format commun en mémoire

<div class="arrow-schema">
  <div class="flux-case arrow-polars">Polars</div>
  <span class="arrow-echange arrow-g">⇄</span>
  <BlocPlein class="arrow-centre" titre="Arrow" />
  <span class="arrow-echange arrow-d">⇄</span>
  <div class="flux-case arrow-duckdb">DuckDB</div>
  <span class="arrow-echange arrow-b">⇅</span>
  <div class="flux-case arrow-parquet">Parquet</div>
</div>

<pre class="bloc-code grand arrow-code"><span class="c-sec"># DuckDB lit directement un DataFrame Polars</span>
duckdb.sql(<span class="c-cle">"SELECT * FROM df"</span>)
<span class="c-sec"># et renvoie un DataFrame Polars</span>
df = duckdb.sql(<span class="c-cle">"SELECT * FROM 'test.parquet'"</span>).pl()</pre>

<p class="conclusion">Aucune conversion, aucune copie : les outils se passent les mêmes colonnes.</p>

---
surtitre: ETL
---

# Mise en pratique : Dagster

<div class="deux-colonnes dagster">
<pre class="bloc-code"><span class="c-cle">import</span> dagster <span class="c-cle">as</span> dg
<span class="c-cle">import</span> polars <span class="c-cle">as</span> pl
<span class="c-sec"></span>
<span class="c-cle">@dg.asset</span>
<span class="c-cle">def</span> bio_brut() -> pl.DataFrame:
    <span class="c-cle">return</span> pl.read_csv(<span class="c-cle">"sources/biologie.csv"</span>)
<span class="c-sec"></span>
<span class="c-cle">@dg.asset</span>
<span class="c-cle">def</span> measurement(bio_brut: pl.DataFrame) -> pl.DataFrame:
    ...  <span class="c-sec"># nettoyer, coder en LOINC</span>
<span class="c-sec"></span>
<span class="c-cle">@dg.asset</span>
<span class="c-cle">def</span> dataset_diabete(measurement, visit_occurrence):
    ...  <span class="c-sec"># jeu de données gold</span></pre>
  <div class="metiers">
    <div class="metier-ligne"><span class="metier">@asset</span><span>Une fonction = une table.</span></div>
    <div class="metier-ligne"><span class="metier">Paramètres</span><span>Les tables dont elle dépend.</span></div>
    <div class="metier-ligne"><span class="metier">Lineage</span><span>Dagster dessine le graphe tout seul.</span></div>
  </div>
</div>
