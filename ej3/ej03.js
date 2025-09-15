/*
# Ejercicio 03.

La función `showRandomDigit` está asociada al click en el display. Al ejecutarse
debe definir un valor aleatorio entre 0 y 9 y mostrar el dígito correspondiente.
*/
function showRandomDigit() {
  const randomDigit = Math.floor(Math.random() * 10);
  updateDisplay(randomDigit);
}

function updateDisplay(digit) {
  const segments = {
    0: ["a", "b", "c", "d", "e", "f"],
    1: ["b", "c"],
    2: ["a", "b", "d", "e", "g"],
    3: ["a", "b", "c", "d", "g"],
    4: ["b", "c", "f", "g"],
    5: ["a", "c", "d", "f", "g"],
    6: ["a", "c", "d", "e", "f", "g"],
    7: ["a", "b", "c"],
    8: ["a", "b", "c", "d", "e", "f", "g"],
    9: ["a", "b", "c", "d", "f", "g"],
  };

  document.querySelectorAll(".segment").forEach((seg) => {
    seg.style.backgroundColor = "#222";
  });

  segments[digit].forEach((seg) => {
    document.getElementById(`seg-${seg}`).style.backgroundColor = "#f00";
  })
};