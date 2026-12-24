
document.addEventListener("DOMContentLoaded", function () {

    const botonAbrir = document.getElementById("abrirRecuerdo");
    const portada = document.getElementById("portada");
    const recuerdo = document.getElementById("recuerdo");
    const musica = document.getElementById("musicaFondo");

    botonAbrir.addEventListener("click", function () {

        // Ocultar la portada
        portada.hidden = true;

        // Mostrar el recuerdo
        recuerdo.hidden = false;

        // Llevar la pantalla al recuerdo
        recuerdo.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        // Intentar reproducir la música
        if (musica) {
            musica.play().catch(function (error) {
                console.log("La reproducción necesita interacción:", error);
            });
        }

    });

});
