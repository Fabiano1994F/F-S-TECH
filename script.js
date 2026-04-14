// --- 1. BANCO DE DADOS DE PRODUTOS ---
const produtos = [
    { id: 1, nome: "Hub USB 2.0 7 portas USB", preco: "R$ 24,99", imagem: "img/hubusb.jpeg", specs: "Conecte até 7 dispositivos simultaneamente em seu computador com este hub USB 2.0." },
    { id: 2, nome: "Carregador Veíucular Tipo c WU-F009 TPC", preco: "R$ 24,99", imagem: "img/carregador-veicular.jpg", specs: "Carregador veicular Tipo C oferece carregamento rápido..." },
    { id: 3, nome: "Fone Sem Fio Readmi AirDots 2", preco: "R$ 39,99", imagem: "img/fone-sem-fio.jpg", specs: "Fones de ouvido sem fio Redmi AirDots 2 oferecem som de alta qualidade..." },
    { id: 4, nome: "Fone com fio LELONG LE-0201", preco: "R$ 14,99", imagem: "img/fone-lelong.jpg", specs: "Fone de ouvido com fio LELONG oferece som nítido..." },
    { id: 5, nome: "Fone De Ouvido Com Fio Estereo Ka-5315", preco: "R$ 11,99", imagem: "img/fone-de-ouvido-2.jpg", specs: "Fone de ouvido com fio estéreo KA-5315 com microfone..." },
    { id: 6, nome: "Cabo HDMI 2 Metros", preco: "R$ 19,99", imagem: "img/cabo-hdmi.jpg", specs: "Suporta 4K, Conector banhado a ouro..." },
    { id: 7, nome: "Mouse Com Fio Office Easy MAXPRINT", preco: "R$ 12,99", imagem: "img/mouse-com-fio.jpg", specs: "Mouse com fio Maxprint Office Easy oferece precisão de 1200 DPI..." },
    { id: 8, nome: "Mouse Sem Fio KAPBOM KA-633", preco: "R$ 29,99", imagem: "img/mouse-sem-fio.jpg", specs: "Mouse sem fio KAPBOM KA-633 oferece precisão de 1200 DPI..." },
    { id: 9, nome: "PenDrive MAXPEN 8GB", preco: "R$ 31,99", imagem: "img/pendrive-8.jpg", specs: "Armazenamento confiável e portabilidade para seus arquivos..." },
    { id: 10, nome: "Carregador Portátil Power Bank 10000mAh", preco: "R$ 69,99", imagem: "img/carregador-power-bank.jpg", specs: "Energia confiável para seus dispositivos em qualquer lugar..." },
    { id: 11, nome: "Suporte Veícular para Celular", preco: "R$ 29,99", imagem: "img/suporte-veicular.jpg", specs: "Suporte veicular para celular oferece fixação segura..." },
    { id: 12, nome: "Teclado com fio MAXPRINT USB 2.0", preco: "R$ 38,99", imagem: "img/teclado-usb.jpg", specs: "Teclado com fio MAXPRINT USB 2.0 oferece digitação confortável..." },
    { id: 13, nome: "Fone de Ouvido Bluetooth V5.3 M10", preco: "R$ 44,99", imagem: "img/FoneDeOuvidobt.jpeg", specs: "Fone de ouvido Bluetooth V5.3 M10 oferece qualidade de som e super moderno." },
    { id: 14, nome: "Fone de Ouvido Headset BM-223", preco: "R$ 49,99", imagem: "img/headset.jpeg", specs: "Fone de ouvido Headset BM-223 oferece qualidade de som e conforto." },
    { id: 15, nome: "Lanterna Recarregável KA-L1588", preco: "R$ 24,99", imagem: "img/lanterna02.jpeg", specs: "Lanterna recarregável KA-L1588 oferece iluminação intensa e durabilidade..." },
    { id: 16, nome: "Suporte de celular p/moto", preco: "R$ 39,99", imagem: "img/suporteparamoto.jpeg", specs: "Suporte de celular p/moto oferece fixação segura e conveniência." },
    { id: 17, nome: "Livro de Colorir CAPA DURA (10 personagens variados)", preco: "R$ 10,99", imagem: "img/livrodecolorir.jpeg", specs: "Livro de colorir oferece entretenimento e criatividade." },
    { id: 18, nome: "Kit Canetas Marcadoras 80 cores MKB-80", preco: "R$ 32,99", imagem: "img/canetasdecolorir.jpeg", specs: "Kit de canetas marcadoras oferece solução completa para desenho." },
    { id: 19, nome: "Carregador Turbo V8 20W PEI-QC501-1", preco: "R$ 32,99", imagem: "img/carregador20w.jpeg", specs: "Carregador turbo V8 20W oferece carregamento rápido e segurança." },
    { id: 20, nome: "Cabo de dados para IOS 1m", preco: "R$ 12,99", imagem: "img/cabodedadosios.jpeg", specs: "Cabo para IOS oferece conectividade confiável." },
    { id: 21, nome: "Cabo de dados Tipo C", preco: "R$ 7,99", imagem: "img/cabodedadostipoc.jpeg", specs: "Cabo Tipo C oferece desempenho excepcional." },
    { id: 22, nome: "Carregador Rápido IOS PEI-185-2", preco: "R$ 39,99", imagem: "img/carregadorios.jpeg", specs: "Carregador rápido para dispositivos IOS." },
    { id: 23, nome: "Caixa de som Exbom CS-M31BTL", preco: "R$ 49,99", imagem: "img/caixadesom.jpeg", specs: "Caixa de som Exbom oferece qualidade de som e design moderno." },
    { id: 24, nome: "Carregador USB 22.5W Tipo C", preco: "R$ 34,99", imagem: "img/carregador225w.jpeg", specs: "Carregador USB 22.5W oferece eficiência e segurança." },
    { id: 25, nome: "Garrafa Térmica de 500ml", preco: "R$ 39,99", imagem: "img/garrafa500ml.jpeg", specs: "Mantém a temperatura das bebidas por horas." },
    { id: 26, nome: "Fone de Ouvido sem fio i13 DR-22", preco: "R$ 39,99", imagem: "img/fonebti12.jpeg", specs: "Fone i13 oferece qualidade de som e conforto." },
    { id: 27, nome: "Garrafa térmica com medidor LED 500ml", preco: "R$ 39,99", imagem: "img/garrafa500mlled.jpeg", specs: "Garrafa térmica com visor de temperatura em LED." },
    { id: 28, nome: "Cabo micro USB V8", preco: "R$ 7,99", imagem: "img/cabov8.jpeg", specs: "Cabo V8 oferece conectividade confiável." },
    { id: 29, nome: "Copo Térmico c/tampa e abridor", preco: "R$ 37,99", imagem: "img/copotermico.jpeg", specs: "Copo térmico Virginia mantém a temperatura por horas." }
];

// Seletores principais
const container = document.getElementById('catalogo-container');
const modal = document.getElementById('modal-detalhes');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close-btn');
const inputBusca = document.getElementById('input-busca');

// Variáveis do Slider
let currentSlide = 0;
let autoSlide;

// --- 2. FUNÇÕES GLOBAIS ---

// Renderizar Catálogo
function renderizarCatalogo(listaParaExibir) {
    if (!container) return;
    if (listaParaExibir.length === 0) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 50px;"><p>Nenhum produto encontrado.</p></div>`;
        return;
    }
    container.innerHTML = listaParaExibir.map(prod => `
        <div class="card-produto" onclick="abrirDetalhes(${prod.id})">
            <img src="${prod.imagem}" alt="${prod.nome}">
            <h3>${prod.nome}</h3>
            <p class="preco">${prod.preco}</p>
        </div>
    `).join('');
}

// Abrir Modal de Detalhes
window.abrirDetalhes = function (id) {
    const prod = produtos.find(p => p.id === id);
    if (!prod) return;

    const seuWhatsapp = "5511981530914"; 
    const mensagem = encodeURIComponent(`Olá! Tenho interesse no produto: *${prod.nome}* (${prod.preco}).`);
    const linkZap = `https://wa.me/${seuWhatsapp}?text=${mensagem}`;

    modalBody.innerHTML = `
        <div style="text-align: center;">
            <img src="${prod.imagem}" alt="${prod.nome}" style="max-width: 180px; border-radius: 10px; margin-bottom: 15px;">
            <h2 style="color: #030342;">${prod.nome}</h2>
            <p style="text-align: left; background: #f9f9f9; padding: 15px; border-radius: 8px;">${prod.specs}</p>
            <p class="preco" style="font-size: 1.6rem; margin: 20px 0;">${prod.preco}</p>
            <a href="${linkZap}" target="_blank" class="btn-whatsapp" style="display: block; background: #25d366; color: white; padding: 15px; border-radius: 30px; text-decoration: none; font-weight: bold;">Chamar no WhatsApp</a>
        </div>
    `;
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
}

// Lógica do Slider
window.showSlide = function(index) {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    slides.forEach(s => s.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
};

window.changeSlide = function(step) {
    showSlide(currentSlide + step);
    resetTimer();
};

function startTimer() {
    autoSlide = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);
}

function resetTimer() {
    clearInterval(autoSlide);
    startTimer();
}

// --- 3. INICIALIZAÇÃO (Tudo dentro de um único DOMContentLoaded) ---
document.addEventListener('DOMContentLoaded', () => {
    
    // Menu Mobile
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenu.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    // Inicializar Catálogo
    if (container) {
        renderizarCatalogo(produtos);
    }

    // Busca
    if (inputBusca) {
        inputBusca.addEventListener('input', (e) => {
            const termo = e.target.value.toLowerCase();
            const filtrados = produtos.filter(p =>
                p.nome.toLowerCase().includes(termo) ||
                p.specs.toLowerCase().includes(termo)
            );
            renderizarCatalogo(filtrados);
        });
    }

    // Inicializar Slider
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        startTimer();
    }

    // Formulário de Contato
    const formContato = document.getElementById('form-contato');
    if (formContato) {
        formContato.addEventListener('submit', function (e) {
            e.preventDefault();
            const nome = this.querySelector('[name="nome"]').value;
            const email = this.querySelector('[name="email"]').value;
            const assuntoElement = this.querySelector('[name="assunto"]');
            const assuntoTexto = assuntoElement.options[assuntoElement.selectedIndex].text;
            const msg = this.querySelector('[name="mensagem"]').value;

            const zapMsg = `*Novo Contato (F&S TECH)*\n\n` +
                `*Nome:* ${nome}\n` +
                `*E-mail:* ${email}\n` +
                `*Assunto:* ${assuntoTexto}\n` +
                `*Mensagem:* ${msg}`;

            window.open(`https://wa.me/5511981530914?text=${encodeURIComponent(zapMsg)}`, '_blank');
            this.reset();
        });
    }

    // Fechar Modal
    if (closeBtn) {
        closeBtn.onclick = () => { 
            modal.style.display = "none"; 
            document.body.style.overflow = "auto"; 
        };
    }
});

// Fechar modal clicando fora dele
window.onclick = (e) => { 
    if (e.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
};