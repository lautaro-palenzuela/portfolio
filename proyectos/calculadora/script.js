document.addEventListener("DOMContentLoaded", () => {

    const display = document.getElementById("display");
    const botones = document.querySelectorAll(".btn");
    const botonBorrar = document.getElementById("borrarHistorial");

    let primerNumero = null;
    let operador = null;
    let segundoNumero = null;
    let esperandoSegundoNumero = false;

    let historial = JSON.parse(localStorage.getItem("historial")) || [];

    function actualizarHistorial() {
        const lista = document.getElementById("listaHistorial");
        lista.innerHTML = "";

        historial.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            lista.appendChild(li);
        });
    }

    actualizarHistorial();

    function calcular(a, op, b) {
        a = Number(a);
        b = Number(b);

        if (op === "+") return a + b;
        if (op === "-") return a - b;
        if (op === "*") return a * b;
        if (op === "/") {
            if (b === 0) return "Error";
            return a / b;
        }
    }

    function manejarNumero(valor) {
        if (esperandoSegundoNumero) {
            display.textContent = valor;
            esperandoSegundoNumero = false;
        } else {
            display.textContent =
                display.textContent === "0"
                    ? valor
                    : display.textContent + valor;
        }
    }

    function manejarOperador(op) {
        if (operador && esperandoSegundoNumero) {
            operador = op;
            return;
        }

        if (primerNumero === null) {
            primerNumero = display.textContent;
        } else if (operador) {
            segundoNumero = display.textContent;
            const resultado = calcular(primerNumero, operador, segundoNumero);

            display.textContent = resultado;

            historial.push(`${primerNumero} ${operador} ${segundoNumero} = ${resultado}`);
            localStorage.setItem("historial", JSON.stringify(historial));
            actualizarHistorial();

            primerNumero = resultado;
        }

        esperandoSegundoNumero = true;
        operador = op;
    }

    function manejarIgual() {
        if (operador === null) return;

        segundoNumero = display.textContent;
        const resultado = calcular(primerNumero, operador, segundoNumero);

        display.textContent = resultado;

        historial.push(`${primerNumero} ${operador} ${segundoNumero} = ${resultado}`);
        localStorage.setItem("historial", JSON.stringify(historial));
        actualizarHistorial();

        primerNumero = null;
        operador = null;
        esperandoSegundoNumero = false;
    }

    function limpiar() {
        display.textContent = "0";
        primerNumero = null;
        operador = null;
        segundoNumero = null;
        esperandoSegundoNumero = false;
    }

    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            const valor = boton.textContent;

            if (boton.classList.contains("clear")) {
                limpiar();
                return;
            }

            if (boton.classList.contains("equal")) {
                manejarIgual();
                return;
            }

            if (boton.classList.contains("operator")) {
                manejarOperador(valor);
                return;
            }

            manejarNumero(valor);
        });
    });

    // 🗑 Borrar historial con animación
    if (botonBorrar) {
        botonBorrar.addEventListener("click", () => {

            const items = document.querySelectorAll("#listaHistorial li");

            items.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add("fade-out");
                }, index * 50);
            });

            setTimeout(() => {
                historial = [];
                localStorage.removeItem("historial");
                actualizarHistorial();
            }, items.length * 50 + 300);
        });
    }

    // ⌨️ SOPORTE DE TECLADO
    document.addEventListener("keydown", (event) => {

        const tecla = event.key;

        if (!isNaN(tecla)) {
            manejarNumero(tecla);
        }

        if (["+", "-", "*", "/"].includes(tecla)) {
            manejarOperador(tecla);
        }

        if (tecla === "Enter") {
            manejarIgual();
        }

        if (tecla === "Backspace") {
            display.textContent = display.textContent.slice(0, -1) || "0";
        }

        if (tecla === "Escape") {
            limpiar();
        }
    });

});