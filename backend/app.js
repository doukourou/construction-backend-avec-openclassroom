// on vas appeler importer le module express
const mongoose=require('mongoose')
const express = require("express")
// ensuite on vas appeler la fonction express 
const app = express()

// on vas importer notre shema thing de donner dans le fichier app.js
const thing=require("./models/thing")

const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://leroy:leroy@cedric-cluster.ojg2pih.mongodb.net/?appName=cedric-cluster";
// j'ai rencontrer des soucis de connection a mongodb  car j'ouvrait un connecxion puis la refermais avant meme qu'il y ait un enregistrement 

mongoose.connect(uri)
    .then(() => console.log("Connexion à MongoDB réussie !"))
    .catch(error => console.error("Erreur de connexion:", error));


// on vas ajouté un midleware qui vas nous permettre de recuperer toute les requette dont le contenu est en json 
// il vas nous permettre de recevoir toute les requette json
// souvent on peut voir bodyParser
app.use(express.json())
// pour eviter les erreur de CROS qui font que different serveur ne peuvent pas communiquer 
// ON VAS AJOUTER UNE ENTETE GENEREAL A TOUTE LES REPONSES QUE L'ON VAS ENVOYER POUR AUTORISER L'ACCES A NOTRE API A N'IMPORTE QUI 
 
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*"); //ici on dit que tout les monde peut y accerder avec l'etoile 
    res.setHeader("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content, Accept, Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS"); // ici on precise les mthode accepter 
    next();
});

// on vas creer la route pour toute les requette de type post qui seront fait sur /api/stuff
app.post("/api/stuff",(req,res)=>{
    // nous on vas afficher le contenu de la quette post car on n'a pas encore configurer la BD 

    console.log(req.body)
    // // une fois que l'on affiche il faut que l'on envoie une reponse au frontend  end pour dire que tout c'est bien passer
    // res.status(201).json({message:"objet mis en vente"})
    // on vas modifier notre route post pour utiliser directement le nouveau model de donnée que nous avons importer 
    // on vas creer une nouvel instence de notre model importer au quel on vas passer les information envoyer par notre appli
    
    delete req.body._id  //c'ets la qu'on supprime l'id 

    const thingObject= new thing({
        // avec la commande suivante le serveur vas directement enregister les donner envoyer par notre appli sans qu'on est besoin de les distinguer pour les enregistrer 
        ...req.body
        // mais le soucis c'est qu'il vas renvoyer un id or que mongoose vas generer autaumatiquement l'id 
        // pour eviter cela nous allons faire commme suit
        // jsute avant de creer la nouvel instance nous allons supprimer l'id envoyer par l'appli avant qu'elle ne soit enregistrer pour eviter les soucis 
    })
    // pour maintenant enregistrer la nouvel instance creer on vas utiliser la methode save
    // cette methode vas nous retourner une promesse donc on vas utiliser un .then et un .catch pour informer de l'enregistrement si tout c'est bien passer ou caputrer l'erreur et dire qu'il y'a un soucis 
    console.log(thingObject)
    thingObject.save()
    
        // dans le then il faut envoyer le code 201 pour dire que tout c'est bien passer au frontend sinon il y aura l'expiration de la requette
        .then(() => res.status(201).json({message:"objet mis en vente"}))
        // dans le catch on vas envoyer le code 400 et envoyer l'erruer 
        .catch(error => res.status(400).json({error: error}))
})

// on vas creer la route de l'appi que l'on vas appler grace a la methode get
app.get('/api/stuff',(req,res,next)=>{
    // on vas metre les infos que les veut envoyer 
    // const stuff =[{
    //     _id:"1",
    //     title:"mon premier objet",
    //     description:"les infos de l'objet",
    //     imageUrl:"",
    //     price:4900,
    //     userId:"dddd"
    // },
    // {
    //     _id:"2",
    //     title:"mon deuxiem objet",
    //     description:"les infos de l'objet",
    //     imageUrl:"",
    //     price:2900,
    //     userId:"vvvv"
    // }
    // ]
    // // ici on vas envoyer le code http 200 pour dire que ca fonctionne 
    // // et on vas envoyer les données contenu dans stuff dans le format json 
    // res.status(200).json(stuff)

    // on vas maintenant configuere la route get pour quel parte recuperer directement les informations dans la base de donnée 
    // pour ce faire on vas rappeler notre model thing et lui appliquer la methode find
    // on peut grace a find dire que l'on veut recuperer un type d'element bien precis comme le nom le prenom etc
    // la methode find nous renvoie une promesse donc on vas utiliser then et catch
    // dans le then on vas envoyer le tableau de notre recherche   sous format json sau front et dans le catch on vas lui renvoyer l'erreur que se produira

    thing.find()
        .then(things=>{res.status(200).json(things)})
        .catch(error => res.status(400).json({error: error}))
})

// on vas maintenant rajouter une route put pour modifier un element contenu dans notre base 
app.put("/api/stuff/:id", (req,res,next)=>{ //ici on ajouute le paramettre id pour selectionner l'id de l'objet qui vas etre modifier 
    // en appliquant la methode updateOne on modifie un seul element de la base correspondant a l'id de l'objet 
    // on l'applique sut la structure le nom de la structure (thing)
    // comme premier argument du updateOne on met la compraison par exemple on dit qu'on veut modifier les informations correspondant a l'id de la requette
    // en gros on dit juste que l'on veux modifier les elment correspondant a l'id envoyer par la requette
    // et en deuxieme argument on rajoute les nouveau elemnt a modifier envoyer par le front et on rajoute _id: req.params.id pour dire que l'id de la modification correspond a celui envoyer par la requette

    thing.updateOne({_id: req.params.id},{...req.body,_id: req.params.id})
        // cette ligne vas nous renoyer une promesse et donc on vas utiliser le then et le cacth
        .then(()=> res.status(200).json({message:"oject modifier"})) //on vas renvoyer une reponse pour dire que tout c'est bien passer et eviter l'expiration de la requette 
        .catch((error)=> res.status(400).json({error: error})) //la on vas renvoyer une erreur qui vas etre recuperer
    

})

// on vas rajouter une route pour supprimer un element 
app.delete("/api/stuff/:id",(req,res,next)=>{//on vas egalement utiliser cette route pour faire la suppression 
    // avec la methode deleteOne on pourra suppimer un element bien precis 
    // on vas lui passer en argument le paramettre de comparaison qui vas selectionner l'id contenu dans la requette c'est a dire l'id de l'element que l'on veut supprimer
    thing.deleteOne({_id:req.params.id}) //ceci vas nous renvoyer une promesse donc on vas utiliser .then et .catch
        .then(()=> res.status(200).json({message: "objet bien supprimer"})) //ici on renvoie un message au front pour dire que tout ces biens passer et eviter l'expirations de la requette 
        .catch(error => res.status(400).json({error: error}))//la on vas renoyer l'erreur qui sera caputurer en cas de probleme 



}) 

app.get('/api/stuff/:id', (req, res, next) => { //ici on fait l'appel celon l'id de l'objet on met : pour dire que la on a un paramettre 
    thing.findOne({ _id: req.params.id }) //avec la methode findOne on recherche un seul id qui vas se trouver dans notre bas de donnée thing
        .then(thing => res.status(200).json(thing)) //la on retourne l'id 
        .catch(error => res.status(404).json({ error })); //la on affiche l'erreur si il y'a un probleme 
});
// ici on vas importer le module app pour y acceder depuis n'importe quel fichier du projet 
module.exports=app