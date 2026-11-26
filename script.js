// =========================================================
// 1. MENU INTERATIVO (MOBILE)
// =========================================================
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('ativo');
});

// Fecha o menu ao clicar em um link no celular
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('ativo');
    });
});


// =========================================================
// 2. LOJA VIRTUAL E CARRINHO DE COMPRAS LOCAL
// =========================================================
let carrinho = [];

const modalCarrinho = document.getElementById('modal-carrinho');
const btnAbrirCarrinho = document.getElementById('abrir-carrinho');
const btnFecharCarrinho = document.getElementById('fechar-carrinho');
const listaCarrinhoEl = document.getElementById('lista-carrinho');
const contadorCarrinhoEl = document.getElementById('contador-carrinho');
const valorTotalEl = document.getElementById('valor-total-carrinho');
const btnFinalizarCompra = document.getElementById('btn-finalizar-compra');

// Abrir e fechar modal do carrinho
btnAbrirCarrinho.addEventListener('click', () => modalCarrinho.classList.add('aberto'));
btnFecharCarrinho.addEventListener('click', () => modalCarrinho.classList.remove('aberto'));

// Função para formatar valores em Real (BRL)
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Função para exibir notificação rápida (Toast)
function mostrarNotificacao(mensagem) {
    const toast = document.getElementById('toast');
    toast.textContent = mensagem;
    toast.classList.add('mostrar');
    setTimeout(() => {
        toast.classList.remove('mostrar');
    }, 3000);
}

// Adicionar item ao carrinho
function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ id: Date.now(), nome, preco });
    atualizarCarrinho();
    mostrarNotificacao(`"${nome}" adicionado ao carrinho!`);
}

// Remover item do carrinho
function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    atualizarCarrinho();
}

// Atualiza a interface do carrinho
function atualizarCarrinho() {
    contadorCarrinhoEl.textContent = carrinho.length;
    listaCarrinhoEl.innerHTML = '';

    if (carrinho.length === 0) {
        listaCarrinhoEl.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
        valorTotalEl.textContent = 'R$ 0,00';
        return;
    }

    let total = 0;
    carrinho.forEach(item => {
        total += item.preco;
        const div = document.createElement('div');
        div.className = 'item-carrinho';
        div.innerHTML = `
            <div>
                <strong>${item.nome}</strong><br>
                <span>${formatarMoeda(item.preco)}</span>
            </div>
            <button class="btn-remover" onclick="removerDoCarrinho(${item.id})">Remover</button>
        `;
        listaCarrinhoEl.appendChild(div);
    });

    valorTotalEl.textContent = formatarMoeda(total);
}

// Finalizar pedido (simulação local)
btnFinalizarCompra.addEventListener('click', () => {
    if (carrinho.length === 0) {
        alert('Adicione pelo menos um serviço ou produto ao carrinho antes de finalizar.');
        return;
    }
    alert('Pedido recebido com sucesso! Nossa equipe técnica entrará em contato para agendar a data da vistoria.');
    carrinho = [];
    atualizarCarrinho();
    modalCarrinho.classList.remove('aberto');
});


// =========================================================
// 3. SIMULADOR DE ORÇAMENTO DE VISTORIA
// =========================================================
const selectTipoImovel = document.getElementById('tipo-imovel');
const inputMetragem = document.getElementById('metragem');
const textoMetragem = document.getElementById('valor-metragem');
const checkArt = document.getElementById('incluir-art');
const checkRevistoria = document.getElementById('incluir-revistoria');
const resultadoOrcamentoEl = document.getElementById('resultado-orcamento');
const btnAdicionarSimulado = document.getElementById('btn-adicionar-simulado');

let valorSimuladoAtual = 480;

function calcularOrcamento() {
    const valorBase = Number(selectTipoImovel.value);
    const metragem = Number(inputMetragem.value);
    textoMetragem.textContent = metragem;

    // Cálculo: Base + R$ 3,00 por m²
    let total = valorBase + (metragem * 3);

    if (checkArt.checked) total += Number(checkArt.value);
    if (checkRevistoria.checked) total += Number(checkRevistoria.value);

    valorSimuladoAtual = total;
    resultadoOrcamentoEl.textContent = formatarMoeda(total);
}

// Eventos para recalcular em tempo real
selectTipoImovel.addEventListener('change', calcularOrcamento);
inputMetragem.addEventListener('input', calcularOrcamento);
checkArt.addEventListener('change', calcularOrcamento);
checkRevistoria.addEventListener('change', calcularOrcamento);

// Adiciona o orçamento simulado direto no carrinho
btnAdicionarSimulado.addEventListener('click', () => {
    const tipoTexto = selectTipoImovel.options[selectTipoImovel.selectedIndex].text;
    const descricao = `Vistoria Sob Medida (${tipoTexto} - ${inputMetragem.value}m²)`;
    adicionarAoCarrinho(descricao, valorSimuladoAtual);
});


// =========================================================
// 4. ABAS INTERATIVAS (ALTERAÇÃO DE CONTEÚDO DO CHECKLIST)
// =========================================================
const dadosChecklist = {
    acabamento: {
        titulo: 'Pisos, Revestimentos e Pintura',
        itens: [
            '✔ Teste de percussão em 100% dos pisos e azulejos para identificar peças ocas ou soltas.',
            '✔ Verificação de nivelamento e caimento adequado em áreas molhadas (banheiros e varandas).',
            '✔ Inspeção de rejuntes, manchas, fissuras, trincas e qualidade da pintura sob luz rasante.'
        ]
    },
    hidraulica: {
        titulo: 'Instalações Hidráulicas e Louças',
        itens: [
            '✔ Teste de vazão e pressão em todas as torneiras, chuveiros e registros.',
            '✔ Verificação de vazamentos em sifões, engates flexíveis e caixas acopladas.',
            '✔ Teste de escoamento rápido em ralos, pias e tanques sem retorno de odor.'
        ]
    },
    eletrica: {
        titulo: 'Instalações Elétricas e Quadro de Distribuição',
        itens: [
            '✔ Teste de tensão (127V/220V) e aterramento em todas as tomadas com aparelho específico.',
            '✔ Conferência da identificação dos disjuntores e funcionamento do dispositivo DR.',
            '✔ Teste de interruptores, pontos de iluminação, interfone e infraestrutura de ar-condicionado.'
        ]
    },
    esquadrias: {
        titulo: 'Portas, Janelas e Vidros',
        itens: [
            '✔ Teste de abertura, fechamento, travamento e alinhamento de fechaduras e dobradiças.',
            '✔ Verificação da vedação contra entrada de água da chuva e ruídos externos.',
            '✔ Inspeção de riscos, lascas nos vidros e funcionamento de persianas integradas.'
        ]
    }
};

const botoesAbas = document.querySelectorAll('.aba-btn');
const conteudoChecklist = document.getElementById('conteudo-checklist');

botoesAbas.forEach(botao => {
    botao.addEventListener('click', () => {
        // Remove classe ativa de todos e adiciona no clicado
        botoesAbas.forEach(b => b.classList.remove('ativa'));
        botao.classList.add('ativa');

        // Atualiza o conteúdo HTML
        const chave = botao.getAttribute('data-alvo');
        const info = dadosChecklist[chave];
        const listaHtml = info.itens.map(item => `<li>${item}</li>`).join('');

        conteudoChecklist.innerHTML = `
            <h3>${info.titulo}</h3>
            <ul>${listaHtml}</ul>
        `;
    });
});


// =========================================================
// 5. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
// =========================================================
const formContato = document.getElementById('form-contato');
const feedbackForm = document.getElementById('feedback-form');

formContato.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    if (nome.length < 3) {
        exibirFeedback('Por favor, informe seu nome completo.', 'red');
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        exibirFeedback('Por favor, informe um e-mail válido.', 'red');
        return;
    }

    if (telefone.length < 8) {
        exibirFeedback('Por favor, informe um telefone com DDD.', 'red');
        return;
    }

    if (mensagem.length < 10) {
        exibirFeedback('Descreva um pouco mais sobre o imóvel na mensagem.', 'red');
        return;
    }

    // Sucesso
    exibirFeedback('Solicitação enviada com sucesso! Um engenheiro responderá em breve.', 'green');
    formContato.reset();
});

function exibirFeedback(texto, cor) {
    feedbackForm.textContent = texto;
    feedbackForm.style.color = cor;
}