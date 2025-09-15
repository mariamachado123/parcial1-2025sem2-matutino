/**
 * EJERCICIO DE PARCIAL: SISTEMA DE GESTIÓN DE BIBLIOTECA UNIVERSITARIA
 * 
 * OBJETIVO: Implementar un sistema que permita gestionar los préstamos de libros 
 * en una biblioteca universitaria, aplicando conceptos avanzados de manipulación
 * de objetos y arrays en JavaScript.
 * 
 * INSTRUCCIONES:
 * 1. Analiza la estructura de datos proporcionada
 * 2. Implementa todas las funciones requeridas 
 * 3. Prueba tus funciones con los datos de ejemplo y los casos de prueba proporcionados
 * 4. NO modifiques la estructura base de los objetos, solo añade las funcionalidades solicitadas
 */

// Importamos los datos desde el archivo JSON usando ES6 import
import bibliotecaData from './datos_biblioteca.json' assert { type: 'json' };

// Creamos una copia de los datos para trabajar con ellos
const biblioteca = { ...bibliotecaData };

/**
 * FUNCIONES A IMPLEMENTAR:
 */

/**
 * 1. Función para prestar un libro
 * 
 * Implementa una función que gestione el proceso de préstamo de un libro a un estudiante.
 * Deberás realizar las validaciones necesarias y actualizar los registros correspondientes.
 * 
 * @param {number} idLibro - ID del libro a prestar
 * @param {number} idEstudiante - ID del estudiante que pide prestado
 * @param {string} fechaPrestamo - Fecha del préstamo (formato YYYY-MM-DD)
 * @return {boolean|string} - true si se realizó el préstamo, mensaje de error si no
 */
function prestarLibro(idLibro, idEstudiante, fechaPrestamo) {
  const libro = findBookById(idLibro);
  if (!libro) return "Error: Libro no encontrado.";
  if (!libro.disponible) return "Error: Libro no disponible para préstamo.";

  const estudiante = findStudentById(idEstudiante);
  if (!estudiante) return "Error: Estudiante no encontrado.";
  
  libro.disponible = false;
  estudiante.librosActuales.push({ libro: libro.id });
  libro.prestamos.push({ estudiante: estudiante.nombre, fechaPrestamo, fechaDevolucion: null });
  return true;
  }

function findBookById(id) {
  return biblioteca.libros.find(libro => libro.id === id);
}

function findStudentById(id) {
  return biblioteca.estudiantes.find(estudiante => estudiante.id === id);
}

/**
 * 2. Función para buscar libros
 * 
 * Desarrolla una función de búsqueda flexible que permita encontrar libros 
 * según diversos criterios como título, autor, categoría y disponibilidad.
 * 
 * @param {object} criterios - Objeto con los criterios de búsqueda
 * @return {array} - Array con los libros que cumplen los criterios
 */
function buscarLibros(criterios) {
  return biblioteca.libros.filter(libro => {
    for (let key in criterios) {
      if (libro[key] !== criterios[key]) {
        return false;
      }
    }
    return true;
  });
}

// ALGUNOS CASOS DE PRUEBA
// Descomentar para probar tu implementación

console.log("Probando préstamo de libro:");
console.log(prestarLibro(2, 3, "2025-09-13"));

console.log("\nBuscando libros de programación disponibles:");
console.log(buscarLibros({categoria: "Programación", disponible: true}));

