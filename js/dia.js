function determinarDia() {
    let valor = parseInt(document.getElementById("valor").value);
    let determinar = document.getElementById("Determinar");

    if (valor < 1 || valor > 365 || isNaN(valor)) {
        determinar.textContent = "Ingrese un número entre 1 y 365.";
        return;
    }

    if (valor <= 31) {
        determinar.textContent = "El día es " + valor + " de Enero";
    }
    else if (valor <= 59) {
        determinar.textContent = "El día es " + (valor - 31) + " de Febrero";
    }
    else if (valor <= 90) {
        determinar.textContent = "El día es " + (valor - 59) + " de Marzo";
    }
    else if (valor <= 120) {
        determinar.textContent = "El día es " + (valor - 90) + " de Abril";
    }
    else if (valor <= 151) {
        determinar.textContent = "El día es " + (valor - 120) + " de Mayo";
    }
    else if (valor <= 181) {
        determinar.textContent = "El día es " + (valor - 151) + " de Junio";
    }
    else if (valor <= 212) {
        determinar.textContent = "El día es " + (valor - 181) + " de Julio";
    }
    else if (valor <= 243) {
        determinar.textContent = "El día es " + (valor - 212) + " de Agosto";
    }
    else if (valor <= 273) {
        determinar.textContent = "El día es " + (valor - 243) + " de Septiembre";
    }
    else if (valor <= 304) {
        determinar.textContent = "El día es " + (valor - 273) + " de Octubre";
    }
    else if (valor <= 334) {
        determinar.textContent = "El día es " + (valor - 304) + " de Noviembre";
    }
    else {
        determinar.textContent = "El día es " + (valor - 334) + " de Diciembre";
    }
}
