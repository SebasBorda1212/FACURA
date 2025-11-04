const fs = require ('fs');
 const ARCIVO_DATOS= "datos.txt";
 fs.unlink(ARCIVO_DATOS, (err) => {
 if(err) throw err;
 console.log(ARCIVO_DATOS)
})

