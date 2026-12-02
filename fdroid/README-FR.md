# Préparation F-Droid — Walls 4K

## Ce qui est inclus
- Licence MIT à la racine (`LICENSE`) et champ `license: MIT` dans `package.json`.
- Modèle de métadonnées F-Droid : `metadata/online.gestontech.walls4k.yml.example`.
- Métadonnées Fastlane en français et anglais dans `../fastlane/metadata/android/`.
- Workflow GitHub de contrôle de la présence de la licence et de la validité YAML du modèle.

## Important : pas encore soumissible à F-Droid
Le projet actuel est une application Expo/React Native gérée. Le dépôt ne contient pas encore de projet Android Gradle natif (`android/`), ni de chaîne de compilation reproductible hors ligne. F-Droid doit compiler l'application à partir des sources et ne peut pas utiliser un APK/AAB EAS précompilé comme substitut à cette compilation.

Le modèle YAML est donc volontairement un exemple, pas une métadonnée prête à être acceptée. Il contient des champs de liens génériques qui doivent être remplacés par l'URL du vrai dépôt public dédié. Il faut également générer et vérifier le projet Android natif, figer les dépendances et adapter la recette de build à l'environnement F-Droid avant de proposer une merge request.

## Étapes avant soumission officielle
1. Publier le code source complet dans un dépôt GitHub public dédié.
2. Vérifier que tous les éléments distribués avec l'application sont compatibles avec la licence MIT ou une licence libre compatible. La licence MIT du code ne relicencie pas automatiquement les bibliothèques tierces, polices, images ou autres ressources.
3. Générer le projet Android natif et vérifier qu'il se compile sans EAS ni téléchargement de binaires précompilés pendant la phase de build.
4. Ajouter un tag Git immuable et renseigner le commit/tag, le dépôt public et les commandes de build exactes dans les métadonnées.
5. Installer `fdroidserver`, exécuter `fdroid lint` et tester la compilation dans un environnement compatible F-Droid.
6. Forker `fdroiddata`, ajouter le fichier `metadata/online.gestontech.walls4k.yml`, puis ouvrir une merge request conformément au guide officiel.

Documentation officielle :
- https://f-droid.org/docs/Build_Metadata_Reference/
- https://f-droid.org/docs/Submitting_to_F-Droid_Quick_Start_Guide/
