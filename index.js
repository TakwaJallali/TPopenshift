// TP4 - Application web Node.js / Express (code de l'énoncé)
var express = require('express');   // import du framework Express.js
var app = express();                // création de l'application
// serves files from the root directory : sert les fichiers statiques (index.html) du dossier courant
app.use(express.static('./'));
// écoute sur le port 8080 (port attendu par l'image Node.js d'OpenShift)
app.listen(8080, function () {
    console.log('Listening at http://localhost:8080');
});
