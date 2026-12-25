# Mise à jour trimestrielle

Règle absolue : **rien n'arrive sur `main` sans l'accord écrit du propriétaire dans la conversation.** Dès qu'un fichier est sur `main`, les téléphones le téléchargent.

## 1. Chercher
Nouveautés publiées depuis la date de `source/version.json`, sources officielles d'abord :
SPILF (infectiologie.com), HAS, HCSP, CA-SFM/EUCAST, SFAR, GPIP, ESCMID, ESC, IDSA, OMS, ministère algérien de la Santé et INSP, nomenclature nationale algérienne des médicaments.
Points déjà repérés : SPILF, SFPT et CA-SFM, doses 2026 (l'app utilise l'édition 2025) ; instruction algérienne rage plus récente que février 2016 ; guide national VIH algérien 2023.

Comparer aussi les fiches déjà écrites, pas seulement chercher du nouveau : ouvrir https://recospilf.infectiologie.com/pathologie/ et relire chaque page dont la date « version actualisée » est plus récente que la dernière version de l'app. Pas encore comparé (décembre 2026) : tuberculose, VIH, brucellose, leishmaniose, paludisme, doses de l'enfant, tableau des spectres.

## 2. Proposer
Pour chaque changement : fiche concernée, texte actuel, nouveau texte, source avec lien et date, importance. Lire le document lui-même, pas seulement un résumé. Une dose lue seulement dans un résumé est signalée comme telle. Aucun changement utile : le dire, et s'arrêter là.
Phrases courtes et simples, en français. Le propriétaire lit sur son téléphone.

## 3. Après l'accord seulement
1. Modifier les fichiers de `source/` (lignes séparées par `|`, format décrit en tête de chaque fichier).
2. `source/version.json` : `v` + 1, `nom`, `date`, `nouveautes` (phrases simples, une par changement).
3. `python3 pack.py`, puis `python3 tests/pages.py` et `node tests/cas.js` et `python3 tests/appels.py fuzz` (plusieurs minutes) et `python3 tests/cartes.py`. Tout doit passer.
4. Pousser sur `main` : `source/`, `app.html`, `version.json` ensemble.
5. Vérifier que l'empreinte du fichier en ligne est la bonne.
6. Mettre à jour la version en ligne (artifact « Avis Infectio » du propriétaire) avec les fichiers changés de `source/`, sauf `local.js`, `maj.js` et `version.json`.

## Limites
- Ne jamais mettre ici : clé de signature Android, notes, avis, nom de patient.
- Le fichier Android n'est à refaire que si `android/` change. Il doit être signé avec la clé que garde le propriétaire, sinon il ne s'installe pas par-dessus l'ancien.
- Dose normale de l'adulte affichée par défaut ; adaptation au rein seulement à la demande ; toujours donner la dose, pas seulement la durée ; marques algériennes ; signaler « non vérifié » quand c'est le cas.

- **Poids** : `app.html` doit rester sous 4,3 millions de caractères, sinon le téléphone refuse la mise à jour (`python3 tests/maj.py` le simule). À lancer avant chaque envoi.
