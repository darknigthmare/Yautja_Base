# Centralisation inter-projets — 16 décembre 2026

Statut : audit initial, imports et validation à réaliser. Le README existant annonce 485 fiches, 179 œuvres, 203 sources, 130 correspondances et zéro actif visuel certifié. Ces chiffres ne sont pas recalculés ici.

## Sources de projet identifiées
- [La Longue Chasse](https://github.com/darknigthmare/yautja-la-longue-chasse) : [références Badlands](https://github.com/darknigthmare/yautja-la-longue-chasse/blob/main/docs/BADLANDS_REFERENCES_20261209.md), [anatomie](https://github.com/darknigthmare/yautja-la-longue-chasse/blob/main/docs/AUDIT_ANATOMIE_SOURCES_V282.md), [codex monde natal](https://github.com/darknigthmare/yautja-la-longue-chasse/blob/main/docs/HOMEWORLD-CODEX-V64.md), inventaires The PIT et dossiers content, assets, dlc. Chemins repérés, contenu à dépouiller.
- [Hive Warriors](https://github.com/darknigthmare/Yautja-hive-warriors) : docs/GAME-BIBLE-MUSOU-MASTER.md, docs/BATTLEFIELDS.md, docs/HUNTER-REFERENCE-COMBAT.md, YAUTJA_BASE_INTEGRATION.md. Chemins repérés, contenu à dépouiller.
- [Apex Hunt](https://github.com/darknigthmare/yautja-apex-hunt) et [AVP HUNT HIVE TCG](https://github.com/darknigthmare/avp-hunt-hive-tcg) : consommateurs déjà déclarés ; réaudit des catalogues.
- DLC privé, Alien_base, Aliens-Survivor, Tantalus Frontier : rapprochement à examiner, sans transfert de contenu privé vers une destination de visibilité non vérifiée.

## Périmètre
Personnages, alias, espèces, anatomie, clans, rangs, culture, langue, armes, munitions, projectiles, biomasks, armures, dreadlocks, prothèses, outils, technologies, véhicules, vaisseaux, planètes, cartes, biomes, bâtiments, faune, ennemis, boss, animations, VFX, SFX, références visuelles, œuvres, éditions et chronologies. Séparer identité, variante, pièce modulaire et adaptation de gameplay.

## Procédure
1. Inventorier tous les dépôts, branches et PR pertinentes ; épingler chaque extraction à un commit.
2. Comparer les inventaires avec les IDs existants ; placer les inconnus dans la recherche, sans inventer de preuves.
3. Vérifier les assertions par œuvre et continuité, conformément à SOURCE_POLICY.md. Distinguer licencié, fan, original de projet et canon de la continuité considérée.
4. Ajouter sources, œuvres, traits, relations et correspondances sans écraser les IDs. Les valeurs de gameplay restent locales.
5. Pour chaque référence visuelle : œuvre, édition, scène/page/mission, angle, latéralité, équipement, statut de vérification. Pas de certification 1:1 sans comparaison.
6. Régénérer les exports et catalogues avec npm run build ; exécuter npm run check ; consigner résultats et écarts.
7. Chaque consommateur consulte un snapshot épinglé et remonte les nouvelles pistes au registre central. Ne pas annoncer une intégration runtime sans test.

## Sources officielles à rapprocher du registre
- https://thewaltdisneycompany.com/news/predator-badlands/ — confirme Dek, Thia, Kalisk et le statut de jeune exilé de Dek.
- https://d23.com/how-predator-badlands-expands-the-franchise-in-original-and-surprising-ways/ — identifie Genna dans la légende officielle.
- https://thewaltdisneycompany.com/news/predator-archives/ — documente les archives de costumes, accessoires, masques et armes ; ne prouve pas chaque détail visuel.

## Critère de clôture
Inventaire des dépôts et révisions complet, écarts par catégorie documentés, nouvelles fiches sourcées, exports reconstruits, tests réussis, et aucune donnée privée diffusée sans autorisation. Ce document seul ne constitue pas un import du corpus.
