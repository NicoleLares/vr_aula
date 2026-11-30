# NEXUS VR - Aula Virtual

## Practica 3.3 - Monitoreo remoto de entornos virtuales

Entorno interactivo de realidad virtual que permite
clasificar figuras geometricas dentro de un aula 3D,
registrando los resultados en una base de datos remota.

## Caracteristicas

- Escenario de aula modelado en SketchUp.
- Integracion de modelos GLB.
- Compatibilidad con WebXR y Meta Quest 3.
- Interaccion mediante seguimiento de manos.
- 20 figuras geometricas.
- 4 contenedores de clasificacion.
- Deteccion de aciertos y errores.
- Contador de progreso y cronometro.
- Inicio, finalizacion y reinicio de intentos.
- Registro remoto de clasificaciones.
- Recuperacion ante errores de comunicacion.
- Prevencion de eventos duplicados mediante UUID.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Three.js
- WebXR
- SketchUp
- FastAPI
- AWS EC2
- AWS RDS MySQL
- Vercel
- GitHub Pages

## Funcionamiento

El participante ingresa al aula virtual e inicia
una partida sin necesidad de iniciar sesion.

El servidor genera un intento y un token independiente.
Cada clasificacion se envia mediante la API REST.

Los procedimientos almacenados determinan si la
clasificacion es correcta y guardan los resultados.

El monitor remoto recibe los cambios confirmados
mediante WebSockets seguros.

## Seguridad

- Comunicacion mediante HTTPS.
- Authorization Bearer por intento.
- Validacion de clasificaciones en el servidor.
- Credenciales de MySQL fuera del frontend.
- Identificadores unicos por evento.
- Acceso sin contrasena para el participante.

## Ejecucion local

Clonar el repositorio y abrir index.html mediante
Live Server.

Para utilizar la realidad virtual, acceder desde
un navegador compatible con WebXR mediante HTTPS.

## Enlaces

- Aula virtual:
  https://nicolelares.github.io/vr_aula/

- Monitor remoto:
  https://nicolelares.github.io/vr_monitor/

- Documentacion Swagger:
  https://nexus-vr-nicole.duckdns.org/docs

## Validaciones

Se realizaron pruebas de inicio, cancelacion,
comunicacion REST y actualizacion remota.

La prueba integral de esta version con Meta Quest 3
queda pendiente de documentar.

## Proyecto academico

Desarrollo de soluciones en ambientes virtuales.

Ingenieria en Tecnologias de la Informacion
y Comunicaciones.

Tecnologico Nacional de Mexico - Campus Pachuca.
