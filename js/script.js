// ======== MENU MOBILE ========
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-active');
});

// ======== MURAL DE MENSAGENS (Exemplo simples usando localStorage) ========
/*
Simula um pequeno fórum onde mensagens podem ser adicionadas e ficam salvas no localStorage
*/

const messagesKey = "expatMessages";

// Função para carregar mensagens
function loadMessages() {
    const messagesContainer = document.getElementById('messages-container');
    if (!messagesContainer) return;

    messagesContainer.innerHTML = '';
    const messages = JSON.parse(localStorage.getItem(messagesKey)) || [];

    messages.forEach(msg => {
        const div = document.createElement('div');
        div.classList.add('message');
        div.innerHTML = `<strong>${msg.name}</strong>: ${msg.text}`;
        messagesContainer.appendChild(div);
    });
}

// Função para adicionar mensagem
function addMessage(name, text) {
    const messages = JSON.parse(localStorage.getItem(messagesKey)) || [];
    messages.push({ name, text });
    localStorage.setItem(messagesKey, JSON.stringify(messages));
    loadMessages();
}

// Evento de envio do formulário (se tiver um formulário com id="message-form")
const messageForm = document.getElementById('message-form');
if (messageForm) {
    messageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const nameInput = document.getElementById('msg-name');
        const textInput = document.getElementById('msg-text');
        if (nameInput.value && textInput.value) {
            addMessage(nameInput.value, textInput.value);
            nameInput.value = '';
            textInput.value = '';
        }
    });
}

// ======== PREPARAÇÃO PARA MODAIS DE EVENTOS ========
/*
Você pode criar modais de eventos dinamicamente adicionando divs com a classe "modal"
e mostrar/esconder usando JS. Exemplo simples:
*/

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'block';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'none';
}

// Fechar modal clicando fora
window.addEventListener('click', function(e) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (e.target == modal) {
            modal.style.display = 'none';
        }
    });
});

function flipCard(id) {
    document.getElementById(id).classList.toggle("flipped");
}

/* ======== FUNÇÃO DE FLIP CARD PARA EVENTOS ======== */
function flipCard(id) {
    const card = document.getElementById(id);
    card.classList.toggle("flipped");
}
