# Checklist avant envoi Google Play

- [ ] `npm install` terminé sans erreur
- [ ] `npx expo-doctor` sans erreur bloquante
- [ ] Test sur appareils Android réels
- [ ] Export PNG et permission photo testés
- [ ] AAB production généré par EAS
- [ ] AAB importé dans la piste de test interne
- [ ] Politique de confidentialité hébergée en HTTPS et URL testée
- [ ] Icône 512×512 et image de présentation 1024×500 validées
- [ ] Captures d'écran réelles ajoutées
- [ ] Fiche Play et classification du contenu remplies
- [ ] Déclaration Sécurité des données vérifiée par rapport au binaire
- [ ] Accès à l'application et coordonnées du développeur complétés
- [ ] Envoi en examen

## GitHub Actions
- [ ] Projet EAS créé et `extra.eas.projectId` ajouté à `app.json`
- [ ] Secret GitHub `EXPO_TOKEN` configuré
- [ ] Workflow CI réussi
- [ ] APK de test construit et testé sur appareil réel
- [ ] AAB de production construit
- [ ] (Facultatif) Secret `PLAY_SERVICE_ACCOUNT_JSON` configuré et test interne envoyé
- [ ] (iOS) Compte Apple Developer et identifiants EAS configurés

## F-Droid (publication distincte de Google Play)
- [ ] Vérifier que toutes les ressources et dépendances distribuées sont sous licences libres compatibles ; la licence MIT du code ne couvre pas automatiquement les dépendances tierces.
- [ ] Publier le dépôt source public et remplacer les URL génériques du modèle de métadonnées.
- [ ] Générer un projet Android natif Gradle et établir une compilation reproductible hors ligne sans EAS ni binaires précompilés.
- [ ] Valider les métadonnées avec `fdroid lint` et tester la compilation dans l'environnement F-Droid.
- [ ] Soumettre une merge request dans `fdroiddata` selon le guide officiel.
