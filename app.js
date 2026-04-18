// State
let currentLang = 'es';

// Language Dictionary
const dict = {
    es: {
        welcome: "Tu compañero de salud facial",
        welcomeSub: "Monitorea la calidad de tu piel y entiende tus cambios a lo largo del tiempo.",
        btnStart: "Comenzar Análisis",
        skinType: "Tipo de Piel",
        concern: "Preocupación",
        scanTitle: "Análisis de Calidad",
        scanSub: "Sube o toma una foto frontal con buena iluminación.",
        tapScan: "Toca para abrir cámara",
        disclaimer: "Este análisis es solo informativo y no reemplaza un diagnóstico médico.",
        results: "Resultados del Análisis",
        f1: "Textura: Levemente irregular",
        f2: "Visibilidad de poros: Alta en zona T",
        f3: "Eritema (Rojeces): Bajo",
        f4: "Pigmentación: Uniforme",
        btnTrack: "Guardar en mi Historial",
        progTitle: "Monitoreo Clínico",
        progScore: "Evolución de Calidad de Piel",
        progCompare: "Comparativa (Antes vs Después)",
        compBefore: "Semana 1",
        compAfter: "Hoy",
        alertTitle: "¡Tendencia Positiva!",
        alertDesc: "Tu textura de piel ha mejorado un 15% en las últimas 4 semanas.",
        chatTitle: "Dermie Assistant",
        chatDisc: "Recuerda: Consulta a un dermatólogo para un diagnóstico médico formal.",
        navHome: "Inicio",
        navScan: "Scan",
        navTrack: "Historial",
        navChat: "Assistant",
        botGreeting: "¡Hola! Soy tu asistente virtual Dermie. Estoy aquí para educarte sobre acné, rosácea, piel sensible y envejecimiento. ¿En qué te puedo ayudar hoy?",
        botFallback: "Es una excelente pregunta. Para mantener la salud de tu piel, la constancia es clave. Recuerda siempre usar protección solar y consultar a tu dermatólogo para recomendaciones específicas.",
        botAcne: "El acné es una condición común inflamatoria. Te sugiero mantener tu piel limpia con productos suaves, no manipular las lesiones y evitar ingredientes comedogénicos. Para un tratamiento médico, consulta a tu dermatólogo.",
        botRosacea: "La rosácea causa enrojecimiento y sensibilidad. Es fundamental usar protector solar diario y evitar desencadenantes como cambios bruscos de temperatura o comidas muy picantes. Te sugiero agendar una cita dermatológica.",
        botAging: "Para el envejecimiento prematuro, el pilar es la fotoprotección diaria. Ingredientes como el retinol o la vitamina C pueden ayudar, pero tu dermatólogo puede indicarte la rutina antiedad ideal para tu tipo de piel.",
    },
    en: {
        welcome: "Your Facial Health Companion",
        welcomeSub: "Monitor your skin quality and understand your changes over time.",
        btnStart: "Start Analysis",
        skinType: "Skin Type",
        concern: "Concern",
        scanTitle: "Quality Analysis",
        scanSub: "Upload or take a front-facing photo with good lighting.",
        tapScan: "Tap to open camera",
        disclaimer: "This analysis is for informational purposes only and does not replace medical diagnosis.",
        results: "Analysis Results",
        f1: "Texture: Slightly irregular",
        f2: "Pore visibility: High in T-zone",
        f3: "Erythema (Redness): Low",
        f4: "Pigmentation: Even",
        btnTrack: "Save to My History",
        progTitle: "Clinical Monitoring",
        progScore: "Skin Quality Evolution",
        progCompare: "Comparison (Before vs After)",
        compBefore: "Week 1",
        compAfter: "Today",
        alertTitle: "Positive Trend!",
        alertDesc: "Your skin texture has improved by 15% in the last 4 weeks.",
        chatTitle: "Dermie Assistant",
        chatDisc: "Remember: Consult a dermatologist for formal medical diagnosis.",
        navHome: "Home",
        navScan: "Scan",
        navTrack: "History",
        navChat: "Assistant",
        botGreeting: "Hello! I'm your Dermie virtual assistant. I'm here to educate you on acne, rosacea, sensitive skin, and aging. How can I help you today?",
        botFallback: "That's a great question. To maintain skin health, consistency is key. Always remember to use sun protection and consult your dermatologist for specific recommendations.",
        botAcne: "Acne is a common inflammatory condition. I suggest keeping your skin clean with gentle products, avoiding picking at lesions, and avoiding comedogenic ingredients. For medical treatment, consult your dermatologist.",
        botRosacea: "Rosacea causes redness and sensitivity. It's crucial to use daily sunscreen and avoid triggers like sudden temperature changes or spicy foods. I suggest scheduling a dermatology appointment.",
        botAging: "For premature aging, the cornerstone is daily photoprotection. Ingredients like retinol or vitamin C can help, but your dermatologist can indicate the ideal anti-aging routine for your skin type.",
    }
};

// Elements mapping for translation
const elementsToTranslate = {
    't-welcome': 'welcome', 't-welcome-sub': 'welcomeSub', 't-btn-start': 'btnStart',
    't-skin-type': 'skinType', 't-concern': 'concern', 't-scan-title': 'scanTitle',
    't-scan-sub': 'scanSub', 't-tap-scan': 'tapScan', 't-disclaimer': 'disclaimer',
    't-results': 'results', 't-f1': 'f1', 't-f2': 'f2', 't-f3': 'f3', 't-f4': 'f4',
    't-btn-track': 'btnTrack', 't-prog-title': 'progTitle', 't-prog-score': 'progScore',
    't-prog-compare': 'progCompare', 't-comp-before': 'compBefore', 't-comp-after': 'compAfter',
    't-alert-title': 'alertTitle', 't-alert-desc': 'alertDesc', 't-chat-title': 'chatTitle',
    't-chat-disc': 'chatDisc', 't-nav-home': 'navHome', 't-nav-scan': 'navScan',
    't-nav-track': 'navTrack', 't-nav-chat': 'navChat'
};

// Navigation
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    
    const navItem = document.querySelector(`.nav-item[data-target="${tabId}"]`);
    if(navItem) navItem.classList.add('active');
    
    window.scrollTo(0,0);
}

// Language Toggle
document.getElementById('langToggle').addEventListener('click', function() {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    this.innerText = currentLang === 'es' ? 'EN' : 'ES';
    
    // Update texts
    for (const [id, key] of Object.entries(elementsToTranslate)) {
        const el = document.getElementById(id);
        if (el) el.innerText = dict[currentLang][key];
    }
    
    // Update initial bot bubble if it exists
    const firstBubble = document.querySelector('.chat-bubble.bot');
    if (firstBubble) {
        firstBubble.innerText = dict[currentLang].botGreeting;
    }
});

// Mock Scanner Logic
const scannerFrame = document.getElementById('scannerFrame');
const cameraInput = document.getElementById('cameraInput');
const scannedImage = document.getElementById('scannedImage');
const scanLine = document.getElementById('scanLine');
const scanResults = document.getElementById('scanResults');

scannerFrame.addEventListener('click', () => {
    cameraInput.click();
});

cameraInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            // Show image
            scannedImage.src = event.target.result;
            scannedImage.style.display = 'block';
            document.querySelector('.scanner-placeholder').style.display = 'none';
            
            // Start scan animation
            scanLine.style.display = 'block';
            
            // Simulate AI delay
            setTimeout(() => {
                scanLine.style.display = 'none';
                scanResults.style.display = 'block';
                // Scroll to results
                scanResults.scrollIntoView({ behavior: 'smooth' });
            }, 3000);
        };
        reader.readAsDataURL(file);
    }
});

// Chatbot Logic
const chatInput = document.getElementById('chatInput');
const sendChatBtn = document.getElementById('sendChatBtn');
const chatContainer = document.getElementById('chatContainer');

function addMessage(msg, type) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${type}`;
    bubble.innerText = msg;
    chatContainer.appendChild(bubble);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function handleChat() {
    const text = chatInput.value.trim().toLowerCase();
    if (!text) return;
    
    // Add user message
    addMessage(chatInput.value, 'user');
    chatInput.value = '';
    
    // Simulate typing delay
    setTimeout(() => {
        let response = dict[currentLang].botFallback;
        if (text.includes('acne') || text.includes('acné') || text.includes('grano')) {
            response = dict[currentLang].botAcne;
        } else if (text.includes('rosacea') || text.includes('rosácea') || text.includes('roja') || text.includes('red')) {
            response = dict[currentLang].botRosacea;
        } else if (text.includes('edad') || text.includes('aging') || text.includes('arruga') || text.includes('wrinkle')) {
            response = dict[currentLang].botAging;
        }
        addMessage(response, 'bot');
    }, 1000);
}

sendChatBtn.addEventListener('click', handleChat);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChat();
});
