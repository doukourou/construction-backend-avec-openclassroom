// pour creer un serveur on importe l'objet http pour le faire 
const http =require("http")
// on vas importer le module app de app.js
const app = require("./app")

// on vas importer mongoose pour la creation de la base de donné

// ici on vas dire a la l'application sur quel port le serveur tourne
app.set( process.env.PORT || 3000)

// ici on vas affecter la fonction createServert() a l'objet http cette fonction recois deux argument la requette et la reponse 
// const server = http.createServer((req,res)=>{
//     // on vas ajouter une reponse peut importe le type de requette avec la methode end
//     res.end("voila la reponse du serveur")
//     // cela vas renvoyer une reponse de type string a celui qui fait l'appel sur ce serveur 

// })



// // on vas faire ecouter les requette par le serveur en fonction du port
// // il peut arriver qu'un port soit occuper dans  ce cas on utilise un environement avec process.env.PORT||
const uri = "mongodb+srv://leroy:leroy@cedric-cluster.ojg2pih.mongodb.net/?appName=cedric-cluster";

app.listen(process.env.PORT || 3000)
