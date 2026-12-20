const WHATSAPP_BARBERIA = "51927415808";

const DIRECCION_BARBERIA =
    "Jr. Alberto Cabo Leveau #453, La Banda de Shilcayo, San Martín, Perú";

const UBICACION_BARBERIA =
    "https://maps.app.goo.gl/bjBfndyoZFbJj6PeA";

const preciosServicios = {
    "Corte degradado": 25,
    "Corte clásico": 20,
    "Cejas": 3,
    "Barba": 10,
    "Exfoliante + Black Mask": 25,
    "Ondulación + corte": 80,
    "Tinte y platinados o blanco": 100,
    "Tintes colores fantasías": 60,
    "Alisado + corte": 90
};

function verUbicacion() {
    window.open(UBICACION_BARBERIA, "_blank");
}

function obtenerServicios() {
    return Array.from(
        document.querySelectorAll('input[name="servicios"]:checked')
    ).map(input => input.value);
}

function actualizarTotal() {
    const seleccionados = obtenerServicios();
    const lista = document.getElementById("listaServicios");
    const totalPrecio = document.getElementById("totalPrecio");

    let total = 0;

    if (lista) {
        lista.innerHTML = "";

        if (seleccionados.length === 0) {
            lista.innerHTML = "<li>No has seleccionado servicios.</li>";
        }
    }

    seleccionados.forEach(servicio => {
        const precio = preciosServicios[servicio];

        if (precio === undefined) {
            return;
        }

        total += precio;

        if (lista) {
            const elemento = document.createElement("li");
            elemento.textContent = `${servicio} - S/ ${precio.toFixed(2)}`;
            lista.appendChild(elemento);
        }
    });

    if (totalPrecio) {
        totalPrecio.textContent = `S/ ${total.toFixed(2)}`;
    }

    return total;
}

function fechaLocalActual() {
    const ahora = new Date();
    const anio = ahora.getFullYear();
    const mes = String(ahora.getMonth() + 1).padStart(2, "0");
    const dia = String(ahora.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

function configurarFecha() {
    const campoFecha = document.getElementById("fecha");

    if (campoFecha) {
        campoFecha.min = fechaLocalActual();
    }
}

function fechaBonita(fecha) {
    const partes = fecha.split("-");

    if (partes.length !== 3) {
        return fecha;
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function validarReserva() {
    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
    const servicios = obtenerServicios();

    if (!nombre || !telefono || !fecha || !hora) {
        alert("Por favor, completa todos los campos obligatorios.");
        return false;
    }

    if (!/^\d{9}$/.test(telefono)) {
        alert("Ingresa un número de celular válido de 9 dígitos.");
        return false;
    }

    if (servicios.length === 0) {
        alert("Selecciona por lo menos un servicio.");
        return false;
    }

    if (fecha < fechaLocalActual()) {
        alert("No puedes reservar una fecha anterior a hoy.");
        return false;
    }

    return true;
}

function agendarCita(evento) {
    evento.preventDefault();

    if (!validarReserva()) {
        return;
    }

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
    const mensajeAdicional = document.getElementById("mensaje").value.trim();

    const servicios = obtenerServicios();
    const total = actualizarTotal();

    const detalleServicios = servicios.map(servicio => {
        return `- ${servicio}: S/ ${preciosServicios[servicio].toFixed(2)}`;
    }).join("\n");

    const mensaje =
        `💈 *NUEVA RESERVA - BARRIO FINO*\n\n` +
        `👤 *Cliente:* ${nombre}\n` +
        `📱 *Celular:* ${telefono}\n\n` +
        `✂️ *Servicios seleccionados:*\n${detalleServicios}\n\n` +
        `💰 *TOTAL: S/ ${total.toFixed(2)}*\n\n` +
        `📅 *Fecha:* ${fechaBonita(fecha)}\n` +
        `🕒 *Hora:* ${hora}\n\n` +
        `📝 *Mensaje adicional:* ${mensajeAdicional || "Ninguno"}\n\n` +
        `👨‍💈 *Barbero:* Gherald Gregory Vaca Davila\n\n` +
        `📍 *Dirección:* ${DIRECCION_BARBERIA}\n` +
        `🗺️ *Google Maps:* ${UBICACION_BARBERIA}\n\n` +
        `¡Gracias por elegir BARRIO FINO!`;

    const url =
        `https://wa.me/${WHATSAPP_BARBERIA}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
}

function necesitoAyuda() {
    const mensaje =
        `Hola, BARRIO FINO. Necesito información sobre sus servicios y reservas.\n\n` +
        `📍 Dirección: ${DIRECCION_BARBERIA}\n` +
        `🗺️ Ubicación: ${UBICACION_BARBERIA}`;

    const url =
        `https://wa.me/${WHATSAPP_BARBERIA}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
}

function contactarBarbero() {
    necesitoAyuda();
}

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formularioReserva");

    document.querySelectorAll('input[name="servicios"]').forEach(input => {
        input.addEventListener("change", actualizarTotal);
    });

    if (formulario) {
        formulario.addEventListener("submit", agendarCita);
    }

    configurarFecha();
    actualizarTotal();
});