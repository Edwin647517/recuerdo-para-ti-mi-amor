const botonAbrir = document.getElementById("abrirRecuerdo");
const portada = document.getElementById("portada");
const recuerdo = document.getElementById("recuerdo");
const musicaFondo = document.getElementById("musicaFondo");

botonAbrir.addEventListener("click", function () {

    portada.hidden = true;
    recuerdo.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    musicaFondo.play().catch(error => {
        console.log("No se pudo reproducir la música:", error);
    });

});