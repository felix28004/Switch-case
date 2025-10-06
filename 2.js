var opcion = document.getElementById("retos");
var texto = document.getElementById("texto");

opcion.addEventListener("change", function(){
    switch (opcion.value) {
        case "reto1":
            texto.innerHTML = "Haz 5 flexiones";
            break;
        case "reto2":
            texto.innerHTML = "Bebe un vaso de agua";
            break;
        case "reto3":
            texto.innerHTML = "Despiertate a las 6:00 .A.M.";
            break;
        default:
            texto.innerHTML = "Por favor, elige una opción";
    }
});