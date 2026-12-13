const buscar = document.getElementById("buscar");
const sugerencias = document.getElementById("sugerencias");
const botonBuscar = document.getElementById("botonBuscar");
const articulos = document.querySelectorAll(".articulo");
const sinResultados = document.getElementById("sinResultados");

buscar.addEventListener("focus", () => {
    sugerencias.classList.add("visible");
});

document.addEventListener("click", (e) => {
    if (!e.target.closest(".buscador-contenedor")) {
        sugerencias.classList.remove("visible");
    }
});

function filtrar() {
    const texto = buscar.value.toLowerCase().trim();
    let visibles = 0;

    function limpiar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

    articulos.forEach((articulo) => {
        const contenido = articulo.textContent.toLowerCase();

        if (contenido.includes(texto)) {
            articulo.style.display = "";
            visibles++;
        } else {
            articulo.style.display = "none";
        }
    });

    if (visibles === 0) {
        sinResultados.classList.add("visible");
    } else {
        sinResultados.classList.remove("visible");
    }

    if (texto !== "") {
        sugerencias.classList.remove("visible");
    }
}

buscar.addEventListener("input", filtrar);
botonBuscar.addEventListener("click", filtrar);
buscar.addEventListener("keydown", (e) => {
    console.log("tecla:", e.key);
    if (e.key === "Enter") {
        filtrar();
    }
});