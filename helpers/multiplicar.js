// 1. Importa el módulo para trabajar con archivos
const { rejects } = require('assert');
const fs= require('fs');

/**
 * Función asíncrona que genera y guarda una tabla de multiplicar
 *  * @param {number} base - Número base para generar la tabla (valor por defecto: 5)
 * @param {boolean} listar - Si es true, muestra la tabla en consola (valor por defecto: false)
 * @returns {Promise<string>} Promesa que resuelve con el nombre del archivo creado
 *  * La función usa async/await para manejar operaciones asíncronas de forma síncrona
 */

const color = require ('colors');

const crearArchivo = async (base = 5, listar= false, hasta=10) => { // 2. Define función con valor por defecto
  
  try {
    // Variable que almacenará el contenido de la tabla como cadena de texto
    let salida = '';
    let consola ='';

    // 4. Lógica central: Bucle para crear la tabla
    for( let i=1; i<=hasta; i++){
    
    salida += `${base} x ${i} = ${base * i}\n`;
    consola += `${base} ${'x'.red} ${i} ${'='.red} ${base * i}\n`;
    }

    // Si el parámetro 'listar' es true, muestra la tabla en la consola
    if (listar){
          // 3. Muestra encabezado en consola
          console.log('==================');
          console.log(' Tabla del:'.red, color.blue(base));
          console.log('==================');
          console.log(consola); // 5. Muestra resultado en consola
    }
   
   // 6. OPERACIÓN SÍNCRONA Y BLOQUEANTE: Escribe el archivo
    fs.writeFileSync( `./salida/tabla-${base}.txt`,salida);
    
    // Retorna el nombre del archivo creado como confirmación
    // Esto permite al código que llama a la función saber qué archivo se generó
    return`tabla-${base}.txt`;

   } catch (error) {
    // Si ocurre algún error durante la ejecución (ej: permisos de escritura,
    // disco lleno, etc.), se lanza el error para que lo maneje el llamador
     throw error;
   }
}

// 7. EXPORTACIÓN: Hace visible la función para otros archivos

// module.exports es el mecanismo de CommonJS para exportar en Node.js
// Se exporta un objeto con una propiedad 'crearArchivo' que contiene la función
module.exports = {
 crearArchivo   // Forma abreviada de ES6 para crearArchivo: crearArchivo
}



