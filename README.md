# EDS Workshop

Workshop sur les entrepôts de données de santé (EDS).

## Ressources

| Ressource    | Lien                                                                 |
| ------------ | -------------------------------------------------------------------- |
| Présentation | [eds-workshop.netlify.app](https://eds-workshop.netlify.app/)        |
| Quiz         | [eds-workshop.netlify.app/eds.html](https://eds-workshop.netlify.app/eds.html) |
| Dataset      | [Proton Drive](https://drive.proton.me/urls/RFQ40RHCMG#ljrifKBhW7ee) |
| Dépots quizz | [Deposer vos réponses ici](https://drive.proton.me/urls/Q3X6DY7WVW#pY2mZxjufLX8)

> L'accès à la présentation et au quiz est protégé par un identifiant et un
> mot de passe, communiqués pendant le workshop.

## Contenu du dépôt

- `slides/` : le code source de la présentation, rédigée avec [Slidev](https://sli.dev/).
- `eds/` : un projet d'orchestration de données réalisé avec [Dagster](https://dagster.io/).

## Prérequis

Chaque participant doit disposer d'un ordinateur configuré pour le
développement, avec :

- [Git](https://git-scm.com/) ;
- Python 3.11 ou plus récent (jusqu'à 3.14) ;
- [uv](https://docs.astral.sh/uv/) pour gérer l'environnement Python ou autre si préférence.

Les principaux packages utilisés pendant le workshop sont :

- `dagster==1.13.31`
- `duckdb>=2.0.1`
- `polars>=2.2.0`
- `pyarrow>=26.0.1`

Pendant le workshop, vous devrez explorer des bases de données DuckDB et
SQLite. Utilisez le client de votre choix ; nous conseillons :

- [DBeaver](https://dbeaver.io/) (DuckDB et SQLite) ;
- [Harlequin](https://harlequin.sh/) (DuckDB) ;
- [DB Browser for SQLite](https://sqlitebrowser.org/) (SQLite).

## Installation

Clonez le dépôt :

```bash
git clone https://github.com/dridk/eds-workshop.git
cd eds-workshop
```

Puis créez l'environnement Python depuis le dossier `eds/` :

```bash
cd eds
python -m pip install uv   # si uv n'est pas déjà installé
uv sync
```

## Lancer Dagster

Toujours depuis le dossier `eds/` :

```bash
uv run dg dev
```

Puis ouvrez <http://localhost:3000>.

## Compiler et lancer la présentation (présentateur uniquement)

> Cette section concerne uniquement le présentateur : les participants n'ont
> pas besoin de compiler les slides et peuvent suivre la version en ligne.

La présentation nécessite [Node.js](https://nodejs.org/) (version 24 recommandée).
Depuis la racine du dépôt :

```bash
cd slides
npm install
npm run dev
```

Puis ouvrez <http://localhost:3030>.

Pour générer la version statique (dossier `slides/dist/`) :

```bash
npm run build
```
