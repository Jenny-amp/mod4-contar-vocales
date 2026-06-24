// Función expresiva
const contarVocales = function(palabra) {

    let contador = 0;

    const vocales = ["a", "e", "i", "o", "u"];

    for (let letra of palabra.toLowerCase()) {

        if (vocales.includes(letra)) {
            contador++;
        }

    }

    return contador;
};

// Cantidad de palabras
let cantidad = parseInt(
    prompt("¿Cuántas palabras desea ingresar?")
);

// Array para guardar palabras
let palabras = [];

// Solicitar palabras
for (let i = 0; i < cantidad; i++) {

    let palabra = prompt(
        `Ingrese la palabra ${i + 1}`
    );

    palabras.push(palabra);
}

// Unir palabras
let textoCompleto = palabras.join("");

// Contar vocales
let totalVocales = contarVocales(textoCompleto);

// Mostrar resultados
console.log(
    "Total de vocales: " + totalVocales
);

alert(
    "Total de vocales: " + totalVocales
);

document.getElementById("resultado").innerHTML =
`Total de vocales encontradas: ${totalVocales}`;