$(function() {
    var fontSize = parseInt(localStorage.getItem("fontSizeBB")) || 16;

    aplicarTamano();

    function aplicarTamano() {
        $("body, p, a, li, label, input, textarea, button").css("font-size", fontSize + "px");
        $("h1").css("font-size", (fontSize + 6) + "px");
        $("h2").css("font-size", (fontSize + 4) + "px");
        localStorage.setItem("fontSizeBB", fontSize);
    }

    $("#btn-aumentar").on("click", function() {
        fontSize += 2;
        aplicarTamano();
    });

    $("#btn-disminuir").on("click", function() {
        fontSize -= 2;
        if (fontSize < 10) {
            fontSize = 10;
        }
        aplicarTamano();
    });

    var temaGuardado = localStorage.getItem("temaBB") || "oscuro";

    if (temaGuardado === "claro") {
        $("body").addClass("tema-claro");
        $("#btn-tema").text("Modo oscuro");
    } else {
        $("#btn-tema").text("Modo claro");
    }

    $("#btn-tema").on("click", function() {
        $("body").toggleClass("tema-claro");

        if ($("body").hasClass("tema-claro")) {
            localStorage.setItem("temaBB", "claro");
            $("#btn-tema").text("Modo oscuro");
        } else {
            localStorage.setItem("temaBB", "oscuro");
            $("#btn-tema").text("Modo claro");
        }
    });

    $("#form-contacto").on("submit", function(e) {
        e.preventDefault();

        var nombre = $("#nombre").val().trim();
        var apellido = $("#apellido").val().trim();
        var edad = $("#edad").val().trim();
        var comentarios = $("#comentarios").val().trim();
        var mensaje = $("#mensaje-final");

        if (nombre === "" || apellido === "" || edad === "" || comentarios === "") {
            mensaje
                .text("Por favor completá todos los campos antes de enviar.")
                .css("color", "#ff8a8a");
        } else {
            mensaje
                .text("Gracias por tu mensaje, ¡me encanta compartir Breaking Bad con otros fans!")
                .css("color", "#c1e28c");

            this.reset();
        }
    });
});
