document.addEventListener('DOMContentLoaded', () => {
    const ruleta = document.getElementById('ruleta');
    const botonGirar = document.getElementById('girar-btn');
    const resultadoTexto = document.getElementById('resultado');

    // Los premios, ordenados según la rotación de los segmentos en el CSS (empezando en 0deg)
    // 8 segmentos de 45 grados cada uno.
    const premios = [
        "GIRA OTRA VEZ", // 0 deg
        "Teda la Bag", // 45 deg
        "GIRA OTRA la Cola", // 90 deg
        "Media Personalizada", // 135 deg
        "Pin Navideño", // 180 deg
        "suerte la proxima", // 225 deg
        "figura oso Coca Cola", // 270 deg
        "suerte la proxima" // 315 deg
    ];

    // Grados que corresponden al centro de cada premio.
    // 0 deg se encuentra en la posición 0-45. El centro es 22.5 deg.
    // 22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5
    const centroPremios = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];

    let rotacionActual = 0; // Almacena la rotación total para giros futuros

    function girarRuleta() {
        // Deshabilita el botón mientras la ruleta está girando
        botonGirar.disabled = true;
        resultadoTexto.textContent = "¡Girando...";

        // 1. Calcular una rotación aleatoria para la parada
        // El giro debe estar entre 5 y 10 vueltas completas (1800 a 3600 grados)
        const vueltas = Math.floor(Math.random() * 6) + 5; // 5 a 10 vueltas
        const rotacionBase = vueltas * 360;

        // 2. Elegir un índice de premio aleatorio (0 a 7)
        const indiceGanador = Math.floor(Math.random() * premios.length);
        
        // 3. Determinar el grado final de parada
        // Queremos que el indicador apunte al centro del segmento.
        // La ruleta gira en sentido horario. El indicador está en 0 grados.
        // Para que el segmento 0 (GIRA OTRA VEZ) quede debajo del indicador (0deg),
        // necesitamos rotar la ruleta hasta que el centro del segmento esté en 360 - centroPremios[indiceGanador].
        const gradosParada = 360 - centroPremios[indiceGanador];

        // 4. Calcular la rotación total final
        const rotacionTotal = rotacionActual + rotacionBase + gradosParada;

        // 5. Aplicar la rotación al elemento CSS
        ruleta.style.transform = `rotate(${rotacionTotal}deg)`;

        // 6. Actualizar la rotación actual para el próximo giro
        // Usamos el módulo 360 para mantener el valor limpio.
        rotacionActual = rotacionTotal % 360;

        // 7. Esperar a que termine la transición (5 segundos en CSS)
        ruleta.addEventListener('transitionend', function handler() {
            // Habilita el botón
            botonGirar.disabled = false;
            // Muestra el resultado
            resultadoTexto.textContent = `¡Felicidades! Ganaste: ${premios[indiceGanador]}`;

            // Elimina el listener para que no se ejecute en otros giros
            ruleta.removeEventListener('transitionend', handler);
        });
    }

    // Event listener para el botón
    botonGirar.addEventListener('click', girarRuleta);
});