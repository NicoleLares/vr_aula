// =====================================================
// NEXUS VR - PRACTICA 3.3
// COMUNICACION CON FASTAPI Y AWS RDS
// Archivo: js/api.js
// =====================================================

// Direccion temporal para pruebas mediante tunel SSH.
const API_URL = 'http://127.0.0.1:18000';

// =====================================================
// PETICIONES HTTP
// =====================================================

async function request(
    ruta,
    metodo = 'GET',
    datos = null
) {
    const controller = new AbortController();

    const timeout = setTimeout(
        () => controller.abort(),
        15000
    );

    const opciones = {
        method: metodo,
        signal: controller.signal,
        cache: 'no-store'
    };

    if (datos !== null) {
        opciones.headers = {
            'Content-Type': 'application/json'
        };

        opciones.body = JSON.stringify(datos);
    }

    try {
        const respuesta = await fetch(
            `${API_URL}${ruta}`,
            opciones
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok || resultado.success === false) {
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
    return request('/health');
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
    return request(
        `/api/intentos/${idIntento}/clasificar`,
        'POST',
        {
            token: token,
            codigo: codigo,
            id_contenedor: idContenedor,
            clave_evento: claveEvento || crypto.randomUUID()
        }
    );
}

// =====================================================
// FINALIZAR INTENTO
// =====================================================

export async function finalizarIntento(
    idIntento,
    token
) {
    return request(
        `/api/intentos/${idIntento}/finalizar`,
        'POST',
        {
            token: token
        }
    );
}

// =====================================================
// CANCELAR INTENTO
// =====================================================

export async function cancelarIntento(
    idIntento,
    token
) {
    return request(
        `/api/intentos/${idIntento}/cancelar`,
        'POST',
        {
            token: token
        }
    );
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
    return request(
        `/api/intentos/${idIntento}/eventos`
    );
}

// =====================================================
// CONSULTAR TODOS LOS INTENTOS
// =====================================================

export async function obtenerIntentos() {
    return request('/api/intentos');
}