
// =====================================================
// NEXUS VR - PRACTICA 3.3
// API DEL AULA VIRTUAL
// Vercel + FastAPI + AWS RDS
// Acceso sin contrasena
// Archivo: js/api.js
// =====================================================

export const API_URL =
    'https://vrproxy-two.vercel.app/api/proxy';

// =====================================================
// PETICIONES HTTPS
// =====================================================

async function request(
    ruta,
    metodo = 'GET',
    datos = null,
    tokenBearer = null
) {

    const url = new URL(API_URL);

    url.searchParams.set('path', ruta);

    const controller = new AbortController();

    const timeout = setTimeout(
        () => controller.abort(),
        20000
    );

    const opciones = {
        method: metodo,
        signal: controller.signal,
        cache: 'no-store',
        headers: {
            'Accept': 'application/json'
        }
    };

    if (tokenBearer) {
        opciones.headers['Authorization'] =
            `Bearer ${tokenBearer}`;
    }

    if (datos !== null) {

        opciones.headers['Content-Type'] =
            'application/json';

        opciones.body =
            JSON.stringify(datos);
    }

    try {

        const respuesta = await fetch(
            url,
            opciones
        );

        const resultado = await respuesta.json();

        if (
            !respuesta.ok ||
            resultado.success === false
        ) {

            throw new Error(
                typeof resultado.detail === 'string'
                    ? resultado.detail
                    : `Error HTTP ${respuesta.status}`
            );
        }

        return resultado;

    } catch (error) {

        console.error(
            '[NEXUS API]',
            metodo,
            ruta,
            error.message
        );

        throw error;

    } finally {

        clearTimeout(timeout);
    }
}

// =====================================================
// VERIFICAR CONEXION
// =====================================================

export async function verificarConexion() {

    return request('/api/ready');
}

// =====================================================
// INICIAR INTENTO
// =====================================================

export async function iniciarIntento() {

    return request(
        '/api/intentos',
        'POST'
    );
}

// =====================================================
// REGISTRAR CLASIFICACION
// =====================================================

export async function registrarClasificacion(
    idIntento,
    token,
    codigo,
    idContenedor,
    claveEvento
) {
    const evento = await request(
        `/api/intentos/${idIntento}/eventos`,
        'POST',
        {
            codigo,
            id_contenedor: idContenedor,
            clave_evento: claveEvento || crypto.randomUUID()
        },
        token
    );

    return {
        success: true,
        id_intento: idIntento,
        evento
    };
}

// =====================================================
// FINALIZAR INTENTO
// =====================================================

export async function finalizarIntento(
    idIntento,
    token
) {
    const intento = await request(
        `/api/intentos/${idIntento}/finalizar`,
        'PUT',
        null,
        token
    );

    return {
        success: true,
        id_intento: idIntento,
        intento
    };
}

// =====================================================
// CANCELAR INTENTO
// =====================================================

export async function cancelarIntento(
    idIntento,
    token
) {
    const intento = await request(
        `/api/intentos/${idIntento}/cancelar`,
        'PUT',
        null,
        token
    );

    return {
        success: true,
        id_intento: idIntento,
        intento
    };
}

// =====================================================
// CONSULTAR DASHBOARD
// =====================================================

export async function obtenerDashboard(idIntento) {

    return request(
        `/api/intentos/${idIntento}/dashboard`
    );
}

// =====================================================
// CONSULTAR HISTORIAL DE EVENTOS
// =====================================================

export async function obtenerEventos(idIntento) {

    const respuesta = await request(
        `/api/intentos/${idIntento}/eventos`
    );

    if (Array.isArray(respuesta)) {
        return {
            success: true,
            id_intento: idIntento,
            total: respuesta.length,
            eventos: respuesta
        };
    }

    return respuesta;
}

// =====================================================
// CONSULTAR INTENTOS
// =====================================================

export async function obtenerIntentos() {

    return request('/api/intentos');
}
