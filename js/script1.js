function calcularNota(event) {
    event.preventDefault();
 
    const p1 = parseFloat(document.getElementById("p1").value);
    const p2 = parseFloat(document.getElementById("p2").value);
    const p3 = parseFloat(document.getElementById("p3").value);
 
    const promedioParciales = (p1 + p2 + p3) / 3;
    const pesoParciales = promedioParciales * 0.6;
 
    const rangos = {
        A: 91,
        B: 81,
        C: 71,
        D: 61,
        F: 60
    };
 
    let resultadoHTML = `<h3>Resultados:</h3>`;
    resultadoHTML += `<p>Promedio de parciales: ${promedioParciales.toFixed(2)}</p>`;
 
    for (let letra in rangos) {
        const notaNecesaria = (rangos[letra] - pesoParciales) / 0.4;
 
        if (notaNecesaria <= 100 && notaNecesaria > 0) {
            resultadoHTML += `<p>Para obtener ${letra}: necesitas al menos ${notaNecesaria.toFixed(2)} en el examen final.</p>`;
        } else if (notaNecesaria <= 0) {
            resultadoHTML += `<p>Para obtener ${letra}: ya asegurado con tus parciales.</p>`;
        } else {
            resultadoHTML += `<p>Para obtener ${letra}: imposible (necesitarías ${notaNecesaria.toFixed(2)}).</p>`;
        }
    }
 
    document.getElementById("resultado").innerHTML = resultadoHTML;
}