const formFactura = document.querySelector("#form-factura");
const seccionFactura = document.querySelector("#seccion-factura");
const comprobanteFactura = document.querySelector("#comprobante-factura");

if (formFactura) {
    formFactura.addEventListener("submit", (e) => {
        e.preventDefault();

        const carritoActual = JSON.parse(localStorage.getItem("productos-en-carrito")) || [];
        if (carritoActual.length === 0) {
            swal("Carrito vacío", "Agrega productos antes de generar la factura.", "warning");
            return;
        }

        const cliente = {
            nombre: document.querySelector("#factura-nombre").value.trim(),
            documento: document.querySelector("#factura-documento").value.trim(),
            direccion: document.querySelector("#factura-direccion").value.trim(),
            metodoPago: document.querySelector("#factura-pago").value
        };

        const totalFactura = carritoActual.reduce(
            (acc, item) => acc + (Number(item.precio) * Number(item.cantidad)),
            0
        );

        const factura = {
            numeroFactura: `FAC-${Date.now()}`,
            fecha: new Date().toLocaleString("es-CO"),
            cliente,
            productos: carritoActual,
            total: totalFactura
        };

        const historialFacturas = JSON.parse(localStorage.getItem("facturas")) || [];
        historialFacturas.push(factura);
        localStorage.setItem("facturas", JSON.stringify(historialFacturas));

        // Limpiar carrito usando la misma clave de tu proyecto
        localStorage.setItem("productos-en-carrito", JSON.stringify([]));
        if (typeof productosEnCarrito !== "undefined") {
            productosEnCarrito.length = 0;
        }

        seccionFactura.classList.add("disabled");
        if (typeof cargarProductosCarrito === "function") {
            cargarProductosCarrito();
        }
        if (typeof contenedorCarritoVacio !== "undefined") {
            contenedorCarritoVacio.classList.add("disabled");
        }

        renderizarComprobante(factura);
        formFactura.reset();
        swal("Factura generada", `Se registró ${factura.numeroFactura}`, "success");
    });
}

function renderizarComprobante(factura) {
    const itemsHtml = factura.productos
        .map(p => `<li>${p.titulo} x${p.cantidad} — $${Number(p.precio) * Number(p.cantidad)}</li>`)
        .join("");

    comprobanteFactura.classList.remove("disabled");
    comprobanteFactura.innerHTML = `
        <h3>Factura de Venta — AuraPerfum</h3>
        <p><strong>N° Factura:</strong> ${factura.numeroFactura}</p>
        <p><strong>Fecha:</strong> ${factura.fecha}</p>
        <p><strong>Cliente:</strong> ${factura.cliente.nombre} (${factura.cliente.documento})</p>
        <p><strong>Dirección:</strong> ${factura.cliente.direccion}</p>
        <p><strong>Método de pago:</strong> ${factura.cliente.metodoPago}</p>
        <hr style="margin:.8rem 0;">
        <ul style="padding-left:1.2rem; margin-bottom:.8rem;">${itemsHtml}</ul>
        <p style="font-size:1.2rem;"><strong>Total pagado: $${factura.total}</strong></p>
    `;
}