const fs = require ('fs')
const ARCIVO_DATOS= "datos.txt"
fs.writeFile(ARCIVO_DATOS,"hola mundo", 
  (err) => err? console (err) :
  console.log ("archivo creado"));
