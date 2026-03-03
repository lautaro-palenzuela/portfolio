document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // 🔤 LOGO TYPING (solo una vez)
    // =========================

    const textoLogo = "Lautaro.dev";
    const logoElemento = document.getElementById("logoTyping");

    if (logoElemento) {
        let indexLogo = 0;

        function escribirLogo() {
            if (indexLogo < textoLogo.length) {
                logoElemento.textContent += textoLogo.charAt(indexLogo);
                indexLogo++;
                setTimeout(escribirLogo, 80);
            }
        }

        escribirLogo();
    }

    // =========================
    // ✍ HERO TYPING EFECTO
    // =========================

    const textos = [
        "Desarrollador en formación",
        "Construyendo proyectos reales",
        "Aprendiendo cada día"
    ];

    let indexTexto = 0;
    let indexLetra = 0;
    const elemento = document.querySelector(".typing");

    function escribir() {
        if (indexLetra < textos[indexTexto].length) {
            elemento.textContent += textos[indexTexto].charAt(indexLetra);
            indexLetra++;
            setTimeout(escribir, 50);
        } else {
            setTimeout(borrar, 1500);
        }
    }

    function borrar() {
        if (indexLetra > 0) {
            elemento.textContent = textos[indexTexto].substring(0, indexLetra - 1);
            indexLetra--;
            setTimeout(borrar, 30);
        } else {
            indexTexto = (indexTexto + 1) % textos.length;
            setTimeout(escribir, 500);
        }
    }

    escribir();

    // =========================
    // ✨ SCROLL ANIMATION
    // =========================

    const secciones = document.querySelectorAll("section");

    function mostrarSecciones() {
        const trigger = window.innerHeight * 0.85;

        secciones.forEach(sec => {
            const top = sec.getBoundingClientRect().top;
            if (top < trigger) {
                sec.classList.add("visible");
            }
        });
    }

    window.addEventListener("scroll", mostrarSecciones);
    mostrarSecciones();

    // =========================
    // 🌌 PARTICULAS
    // =========================

    tsParticles.load("particles", {
        background: { color: "transparent" },
        particles: {
            number: { value: 60 },
            color: { value: "#00ff88" },
            opacity: { value: 0.3 },
            size: { value: { min: 1, max: 3 } },
            move: { enable: true, speed: 0.5 },
            links: {
                enable: true,
                distance: 150,
                color: "#00ff88",
                opacity: 0.15,
                width: 1
            }
        }
    });

});