
/* =========================================
   PARKLY - JAVASCRIPT PRINCIPAL
   Funcionalidades para las cinco páginas
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. DATOS DE LOS ESTACIONAMIENTOS
    // =====================================

    const estacionamientos = {
        central: {
            nombre: "Parking Central",
            precio: 40,
            ubicacion: "Zona Centro",
            tipo: "Techado",
            seguridad: "Sí",
            camaras: "Sí",
            accesibilidad: "Sí",
            horario: "No especificado"
        },

        express: {
            nombre: "Parking Express",
            precio: 60,
            ubicacion: "Zona Norte",
            tipo: "Aire libre",
            seguridad: "Sí",
            camaras: "No",
            accesibilidad: "No",
            horario: "No especificado"
        },

        premium: {
            nombre: "Parking Premium",
            precio: 80,
            ubicacion: "Zona Sur",
            tipo: "Techado",
            seguridad: "Sí",
            camaras: "Sí",
            accesibilidad: "No",
            horario: "No especificado"
        },

        green: {
            nombre: "Parking Green",
            precio: 30,
            ubicacion: "Zona Oriente",
            tipo: "Aire libre",
            seguridad: "No",
            camaras: "No",
            accesibilidad: "Sí",
            horario: "No especificado"
        }
    };


    // =====================================
    // 2. FUNCIONES AUXILIARES
    // =====================================

    function obtenerFechaLocal() {
        const hoy = new Date();
        const anio = hoy.getFullYear();
        const mes = String(hoy.getMonth() + 1).padStart(2, "0");
        const dia = String(hoy.getDate()).padStart(2, "0");

        return `${anio}-${mes}-${dia}`;
    }

    function normalizarTexto(texto) {
        return (texto || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }


    // =====================================
    // 3. PÁGINA BUSCAR.HTML
    // FILTROS DE ESTACIONAMIENTOS
    // =====================================

    const listaEstacionamientos = document.getElementById("listaEstacionamientos");

    if (listaEstacionamientos) {

        const tarjetas = Array.from(
            listaEstacionamientos.querySelectorAll(".estacionamiento")
        );

        const ubicacion = document.getElementById("ubicacion");
        const filtroPrecio = document.getElementById("filtroPrecio");
        const contadorResultados = document.getElementById("contadorResultados");
        const sinResultados = document.getElementById("sinResultados");
        const ordenPrecio = document.getElementById("ordenPrecio");

        const aplicarFiltros = document.getElementById("aplicarFiltros");
        const limpiarFiltros = document.getElementById("limpiarFiltros");

        function filtrarEstacionamientos() {

            const textoUbicacion = normalizarTexto(
                ubicacion ? ubicacion.value : ""
            );

            const precioMaximo = filtroPrecio && filtroPrecio.value
                ? Number(filtroPrecio.value)
                : Infinity;

            const tipoSeleccionado = document.querySelector(
                'input[name="tipo"]:checked'
            );

            const tipo = tipoSeleccionado
                ? normalizarTexto(tipoSeleccionado.value)
                : "todos";

            const serviciosSeleccionados = Array.from(
                document.querySelectorAll(".filtro-servicio:checked")
            ).map(elemento => normalizarTexto(elemento.value));

            let visibles = 0;

            tarjetas.forEach(tarjeta => {

                const nombre = normalizarTexto(tarjeta.dataset.nombre);
                const zona = normalizarTexto(tarjeta.dataset.zona);
                const precio = Number(tarjeta.dataset.precio);
                const tipoTarjeta = normalizarTexto(tarjeta.dataset.tipo);

                const servicios = normalizarTexto(
                    tarjeta.dataset.servicios
                );

                const coincideUbicacion =
                    !textoUbicacion ||
                    nombre.includes(textoUbicacion) ||
                    zona.includes(textoUbicacion);

                const coincidePrecio = precio <= precioMaximo;

                const coincideTipo =
                    tipo === "todos" ||
                    tipoTarjeta === tipo;

                const coincideServicios = serviciosSeleccionados.every(
                    servicio => servicios.includes(servicio)
                );

                const mostrar =
                    coincideUbicacion &&
                    coincidePrecio &&
                    coincideTipo &&
                    coincideServicios;

                tarjeta.classList.toggle("d-none", !mostrar);

                if (mostrar) {
                    visibles++;
                }
            });

            if (contadorResultados) {
                contadorResultados.textContent =
                    `${visibles} estacionamiento(s) encontrado(s)`;
            }

            if (sinResultados) {
                sinResultados.classList.toggle("d-none", visibles !== 0);
            }
        }

        function ordenarEstacionamientos() {

            if (!ordenPrecio) return;

            const orden = ordenPrecio.value;

            if (orden !== "menor" && orden !== "mayor") return;

            tarjetas.sort((a, b) => {

                const precioA = Number(a.dataset.precio);
                const precioB = Number(b.dataset.precio);

                return orden === "menor"
                    ? precioA - precioB
                    : precioB - precioA;
            });

            tarjetas.forEach(tarjeta => {
                listaEstacionamientos.appendChild(tarjeta);
            });

            filtrarEstacionamientos();
        }

        if (aplicarFiltros) {
            aplicarFiltros.addEventListener("click", filtrarEstacionamientos);
        }

        if (limpiarFiltros) {
            limpiarFiltros.addEventListener("click", function () {

                if (ubicacion) ubicacion.value = "";
                if (filtroPrecio) filtroPrecio.value = "";

                document.querySelectorAll('input[name="tipo"]').forEach(
                    radio => {
                        radio.checked = radio.value === "todos";
                    }
                );

                document.querySelectorAll(".filtro-servicio").forEach(
                    checkbox => {
                        checkbox.checked = false;
                    }
                );

                if (ordenPrecio) ordenPrecio.value = "";

                filtrarEstacionamientos();
            });
        }

        if (ordenPrecio) {
            ordenPrecio.addEventListener("change", ordenarEstacionamientos);
        }

        if (ubicacion) {
            ubicacion.addEventListener("input", filtrarEstacionamientos);
        }

        if (filtroPrecio) {
            filtroPrecio.addEventListener("input", filtrarEstacionamientos);
        }

        document.querySelectorAll('input[name="tipo"]').forEach(radio => {
            radio.addEventListener("change", filtrarEstacionamientos);
        });

        document.querySelectorAll(".filtro-servicio").forEach(checkbox => {
            checkbox.addEventListener("change", filtrarEstacionamientos);
        });

        filtrarEstacionamientos();
    }


    // =====================================
    // 4. PÁGINA EVENTOS.HTML
    // BÚSQUEDA Y FILTROS DE EVENTOS
    // =====================================

    const formEventos = document.getElementById("formEventos");

    if (formEventos) {

        const tarjetasEventos = Array.from(
            document.querySelectorAll(".evento-card")
        );

        const buscarEvento = document.getElementById("buscarEvento");
        const categoriaEvento = document.getElementById("categoriaEvento");
        const sinEventos = document.getElementById("sinEventos");

        function filtrarEventos(evento) {

            if (evento) evento.preventDefault();

            const texto = normalizarTexto(
                buscarEvento ? buscarEvento.value : ""
            );

            const categoria = categoriaEvento
                ? normalizarTexto(categoriaEvento.value)
                : "";

            let encontrados = 0;

            tarjetasEventos.forEach(tarjeta => {

                const nombre = normalizarTexto(tarjeta.dataset.nombre);
                const ubicacion = normalizarTexto(tarjeta.dataset.ubicacion);
                const categoriaTarjeta = normalizarTexto(
                    tarjeta.dataset.categoria
                );

                const coincideTexto =
                    !texto ||
                    nombre.includes(texto) ||
                    ubicacion.includes(texto);

                const coincideCategoria =
                    !categoria ||
                    categoria === "todos" ||
                    categoriaTarjeta === categoria;

                const mostrar = coincideTexto && coincideCategoria;

                tarjeta.classList.toggle("d-none", !mostrar);

                if (mostrar) encontrados++;
            });

            if (sinEventos) {
                sinEventos.classList.toggle("d-none", encontrados !== 0);
            }
        }

        formEventos.addEventListener("submit", filtrarEventos);

        if (categoriaEvento) {
            categoriaEvento.addEventListener("change", filtrarEventos);
        }

        if (buscarEvento) {
            buscarEvento.addEventListener("input", filtrarEventos);
        }

        filtrarEventos();
    }


    // =====================================
    // 5. PÁGINA COMPARAR.HTML
    // COMPARACIÓN DE ESTACIONAMIENTOS
    // =====================================

    const btnComparar = document.getElementById("btnComparar");

    if (btnComparar) {

        const comparar1 = document.getElementById("comparar1");
        const comparar2 = document.getElementById("comparar2");
        const errorComparacion = document.getElementById("errorComparacion");

        function mostrarDato(id, valor) {
            const elemento = document.getElementById(id);

            if (elemento) {
                elemento.textContent = valor;
            }
        }

        function compararEstacionamientos() {

            const opcion1 = comparar1.value;
            const opcion2 = comparar2.value;

            if (!opcion1 || !opcion2 || opcion1 === opcion2) {

                if (errorComparacion) {
                    errorComparacion.classList.remove("d-none");
                    errorComparacion.textContent =
                        "Selecciona dos estacionamientos diferentes para comparar.";
                }

                return;
            }

            if (errorComparacion) {
                errorComparacion.classList.add("d-none");
            }

            const primero = estacionamientos[opcion1];
            const segundo = estacionamientos[opcion2];

            // Nombres
            mostrarDato("nombre1", primero.nombre);
            mostrarDato("nombre2", segundo.nombre);

            // Precios
            mostrarDato("precio1", `$${primero.precio} / hora`);
            mostrarDato("precio2", `$${segundo.precio} / hora`);

            // Ubicaciones
            mostrarDato("ubicacion1", primero.ubicacion);
            mostrarDato("ubicacion2", segundo.ubicacion);

            // Tipos
            mostrarDato("tipo1", primero.tipo);
            mostrarDato("tipo2", segundo.tipo);

            // Servicios
            mostrarDato("seguridad1", primero.seguridad);
            mostrarDato("seguridad2", segundo.seguridad);

            mostrarDato("camaras1", primero.camaras);
            mostrarDato("camaras2", segundo.camaras);

            mostrarDato("accesibilidad1", primero.accesibilidad);
            mostrarDato("accesibilidad2", segundo.accesibilidad);

            // Horarios
            mostrarDato("horario1", primero.horario);
            mostrarDato("horario2", segundo.horario);

            // Recomendación basada en precio
            const titulo = document.getElementById("tituloRecomendacion");
            const texto = document.getElementById("textoRecomendacion");

            if (primero.precio < segundo.precio) {

                titulo.textContent = `${primero.nombre} tiene el precio más bajo`;

                texto.textContent =
                    `Cuesta $${primero.precio} por hora, mientras que ` +
                    `${segundo.nombre} cuesta $${segundo.precio} por hora. ` +
                    `La diferencia es de $${segundo.precio - primero.precio} por hora.`;

            } else if (segundo.precio < primero.precio) {

                titulo.textContent = `${segundo.nombre} tiene el precio más bajo`;

                texto.textContent =
                    `Cuesta $${segundo.precio} por hora, mientras que ` +
                    `${primero.nombre} cuesta $${primero.precio} por hora. ` +
                    `La diferencia es de $${primero.precio - segundo.precio} por hora.`;

            } else {

                titulo.textContent = "¡Ambos tienen el mismo precio!";

                texto.textContent =
                    "Los dos estacionamientos cuestan lo mismo por hora. " +
                    "Puedes elegir considerando su ubicación y los servicios que ofrecen.";
            }
        }

        btnComparar.addEventListener("click", compararEstacionamientos);
    }


    // =====================================
    // 6. PÁGINA ESTACIONAMIENTOS.HTML
    // SELECCIÓN DE ESTACIONAMIENTO
    // =====================================

    const botonesSeleccion = document.querySelectorAll(
        ".seleccionar-estacionamiento"
    );

    const selectorEstacionamiento = document.getElementById("estacionamiento");

    botonesSeleccion.forEach(boton => {

        boton.addEventListener("click", function () {

            const nombre = boton.dataset.estacionamiento;

            if (selectorEstacionamiento) {
                selectorEstacionamiento.value = nombre;
            }

            const formulario = document.getElementById("reservar");

            if (formulario) {
                formulario.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    // =====================================
    // 7. FECHA MÍNIMA DEL FORMULARIO
    // =====================================

    const campoFecha = document.getElementById("fecha");

    if (campoFecha) {
        campoFecha.min = obtenerFechaLocal();
    }


    // =====================================
    // 8. FORMULARIO DE RESERVACIÓN
    // =====================================

    const formReserva = document.getElementById("formReserva");

    if (formReserva) {

        const mensajeExito = document.getElementById("mensajeExito");
        const resumenReserva = document.getElementById("resumenReserva");

        formReserva.addEventListener("submit", function (evento) {

            evento.preventDefault();

            if (!formReserva.checkValidity()) {
                formReserva.reportValidity();
                return;
            }

            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const estacionamiento = document.getElementById("estacionamiento").value;
            const fecha = document.getElementById("fecha").value;
            const hora = document.getElementById("hora").value;
            const duracion = document.getElementById("duracion").value;
            const vehiculo = document.getElementById("vehiculo").value;

            if (fecha < obtenerFechaLocal()) {
                alert("Selecciona una fecha válida. No puedes elegir días anteriores.");
                return;
            }

            if (!estacionamiento) {
                alert("Selecciona un estacionamiento.");
                return;
            }

            // Mostrar resumen
            if (resumenReserva) {

                resumenReserva.replaceChildren();

                const datos = [
                    ["Nombre", nombre],
                    ["Correo", correo],
                    ["Estacionamiento", estacionamiento],
                    ["Fecha", fecha],
                    ["Hora", hora],
                    ["Duración", duracion],
                    ["Vehículo", vehiculo]
                ];

                datos.forEach(([etiqueta, valor]) => {

                    const parrafo = document.createElement("p");
                    const negrita = document.createElement("strong");

                    negrita.textContent = `${etiqueta}: `;
                    parrafo.appendChild(negrita);
                    parrafo.appendChild(document.createTextNode(valor));

                    resumenReserva.appendChild(parrafo);
                });
            }

            if (mensajeExito) {
                mensajeExito.classList.remove("d-none");

                mensajeExito.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

            formReserva.reset();

            if (campoFecha) {
                campoFecha.min = obtenerFechaLocal();
            }
        });
    }


    // =====================================
    // 9. MENSAJE EN CONSOLA
    // =====================================

    console.log("PARKLY: JavaScript cargado correctamente.");

});
