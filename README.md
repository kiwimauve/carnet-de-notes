# Carnet de notes

App Android pour dicter des notes en tenant un bouton enfoncé. Les notes sont classées par journée selon la date dite (« demain », « jeudi », « le 5 décembre »), et les alarmes (« dans 15 minutes rappeler Caro ») sonnent même quand l'app est fermée.

## Installer ou mettre à jour

Sur le téléphone, ouvre :

**https://github.com/kiwimauve/carnet-de-notes/releases/latest/download/carnet-de-notes.apk**

puis installe le fichier. Une nouvelle version s'installe par-dessus l'ancienne, sans perdre les notes.

## Comment c'est construit

- `www/index.html` : toute l'app (interface et logique).
- `.github/workflows/build.yml` : à chaque modification, GitHub fabrique l'APK, le signe et le publie dans « Releases ».
- La clé de signature est gardée dans les secrets du dépôt (`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`). Elle doit rester la même pour que les mises à jour s'installent par-dessus.
