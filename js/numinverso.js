function invertirNum() {
    let valor = document.getElementById("number").value;
    let respuesta = document.getElementById("Invertir");

    if (valor === "") {
        respuesta.textContent = "Ingrese un valor numérico.";
        return;
    }

    let numCad=valor.toString();
    let arreglo = [];

     for (let i = 0; i < numCad.length; i++) {
        arreglo.push(numCad[i]);
    }

    let invertido="";

    for (let i = arreglo.length - 1; i >= 0; i--) {
        invertido += arreglo[i];
    }

    respuesta.textContent = "Número invertido: " + parseInt(invertido);
}
