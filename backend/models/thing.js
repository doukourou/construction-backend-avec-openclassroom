// ici on vas creer le shema de données de notre application 
// on importe mongoose
const mongoose= require("mongoose")

// on vas creer le shema grace a la methode shema donnée par mongoose
const thingshema=mongoose.Schema({
    // on vas mettre la clé titre en suite on dit de quel type elle doit etre
    // puis apres on met que le titre est requie 
    // ici on a pas besoin de creer un champ pour l'id car mongoose le genere automatiquement
    title:{type:String, required:true},
    description:{type:String, required:true},
    imageUrl:{type:String, required:true},
    // la pour le prix le type est un nombre 
    price:{type:Number, required:true},
    userId:{type:String, required:true},
})

// apres avoir creer le model de shema 
// pour l'utiliser nous devons d'abord exporter le model avec cette ligne 
module.exports=mongoose.model("thing",thingshema)
// on a d'abord mis ou se trouvait notre model ensuite on a mis le nom du model que l'on veut exporter 
