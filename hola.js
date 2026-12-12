document.addEventListener('DOMContentLoaded', () => {
    // 1. NAVEGACIÓN ENTRE LAS 3 PANTALLAS
    const tabButtons = document.querySelectorAll('.tab-btn');
    const viewSections = document.querySelectorAll('.view-section');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Quitar clase activa a todos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            viewSections.forEach(sec => sec.classList.remove('active'));

            // Activar el seleccionado
            button.classList.add('active');
            const targetId = button.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // 2. INTERACTIVIDAD PANTALLA FAMILIAS
    const voteButtons = document.querySelectorAll('.vote-btn');
    voteButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const project = btn.getAttribute('data-project');
            btn.textContent = '✅ ¡Voto Registrado!';
            btn.disabled = true;
            alert(`Gracias por apoyar el proyecto: "${project}".`);
        });
    });

    const familyForm = document.getElementById('family-form');
    const familyInput = document.getElementById('family-idea');
    const familyFeedback = document.getElementById('family-feedback');

    familyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (familyInput.value.trim() !== '') {
            familyFeedback.textContent = `✅ Propuesta enviada a la Municipalidad: "${familyInput.value}"`;
            familyInput.value = '';
        }
    });

    // 3. INTERACTIVIDAD PANTALLA JÓVENES
    let currentPoints = 120;
    const pointsDisplay = document.getElementById('user-points');
    const challengeButtons = document.querySelectorAll('.challenge-btn');

    challengeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const earned = parseInt(btn.getAttribute('data-points'));
            currentPoints += earned;
            pointsDisplay.textContent = `${currentPoints} pts`;
            btn.textContent = '🎉 ¡Participando!';
            btn.disabled = true;
        });
    });

    // 4. PANTALLA 3: MODO SIMPLE, 4 BOTONES Y MICRÓFONO
    const micBtn = document.getElementById('mic-btn');
    const micText = document.getElementById('mic-text');
    const voiceOutput = document.getElementById('voice-output');
    const simpleButtons = document.querySelectorAll('.big-action-btn');
    const simpleFeedback = document.getElementById('simple-feedback');

    // Función de lectura en voz alta (Text-to-Speech) para accesibilidad
    function speakMessage(text) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'es-ES';
            utterance.rate = 0.95; // Velocidad ligeramente pausada
            window.speechSynthesis.speak(utterance);
        }
    }

    // Configuración de Reconocimiento de Voz (Web Speech API)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.lang = 'es-ES';
        recognition.interimResults = false;

        micBtn.addEventListener('click', () => {
            try {
                recognition.start();
                micBtn.classList.add('listening');
                micText.textContent = 'Escuchando... Hable ahora';
                voiceOutput.textContent = 'Escuchando su mensaje...';
            } catch (error) {
                recognition.stop();
            }
        });

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            voiceOutput.textContent = `Usted dijo: "${transcript}"`;
            
            const confirmation = `Hemos recibido su mensaje: ${transcript}. Un asesor municipal lo revisará.`;
            simpleFeedback.style.display = 'block';
            simpleFeedback.textContent = `✅ ${confirmation}`;
            speakMessage(confirmation);
        };

        recognition.onspeechend = () => {
            recognition.stop();
            micBtn.classList.remove('listening');
            micText.textContent = 'Toque aquí para hablar';
        };

        recognition.onerror = () => {
            micBtn.classList.remove('listening');
            micText.textContent = 'Toque aquí para hablar';
            voiceOutput.textContent = 'No se pudo escuchar bien. Por favor, intente de nuevo o use los 4 botones.';
            speakMessage('No se pudo escuchar bien. Intente de nuevo.');
        };
    } else {
        // Fallback si el navegador no soporta micrófono nativo
        micBtn.addEventListener('click', () => {
            const demoText = "Solicito reparación de la vereda en mi cuadra.";
            voiceOutput.textContent = `Simulación de voz: "${demoText}"`;
            simpleFeedback.style.display = 'block';
            simpleFeedback.textContent = '✅ Solicitud registrada correctamente.';
            speakMessage('Solicitud registrada correctamente.');
        });
    }

    // Acción de los 4 botones grandes
    simpleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const actionText = btn.getAttribute('data-action');
            const responseMsg = `Ha seleccionado: ${actionText}. La municipalidad está procesando su solicitud.`;
            
            simpleFeedback.style.display = 'block';
            simpleFeedback.textContent = `✅ ${responseMsg}`;
            speakMessage(responseMsg);
        });
    });
});