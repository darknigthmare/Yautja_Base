# Inventaire complémentaire des projets — 2026-12-16

Complément à CENTRALISATION_20261216.md. Dépôts identifiés via GitHub :

| Dépôt | Branche par défaut | Rôle |
|---|---|---|
| Yautja_Base | main | Référentiel |
| yautja-la-longue-chasse | main | Source prioritaire, The PIT inclus |
| yautja-la-longue-chasse-dlc-prive | main | Source à accès restreint |
| Yautja-hive-warriors | master | Source prioritaire |
| yautja-apex-hunt | master | Consommateur existant |
| avp-hunt-hive-tcg | main | AVP Trading Card |
| avp-blood-arena | main | Source supplémentaire |
| alien_base | main | Référentiel complémentaire |
| Aliens-Survivor | main | Candidat AVP |
| aliens-tantalus-frontier | main | Candidat AVP |

## TCG
Le README de avp-hunt-hive-tcg annonce 2021 cartes, 659 recettes, 24 boosters, 985 cartes Arsenal, 43 véhicules avec pilotes, 50 lieux et 105 sujets biologiques. Examiner content-plan/complete-cards.csv, content-plan/coverage-domains.csv, content-plan/manifest.json et docs/BIBLE_JEU.md. Les nombres sont déclaratifs, pas un décompte canonique. Séparer variantes de cartes, statistiques et sujets documentaires.

## Blood Arena
Le README distingue 4 profils historiques vérifiés et 14 reconstructions provisoires. Examiner data/blood-arena.profiles.json, data/cross-game-references.json et data/alien-base.unified-blood.json. Ne pas promouvoir les profils provisoires en canon. Dédupliquer les imports TCG et Alien_base.

## Blitz
La recherche GitHub sur Blitz a identifié breach-blitz-spinoff. Son README décrit un spin-off Multiverse Breach, sans confirmer une identité AVP. Garder comme piste non confirmée ; rechercher également les titres historiques, branches et archives. Ne pas assimiler automatiquement à Blood Arena.

Statut : inventaire documentaire, aucun import ni test de corpus effectué.
