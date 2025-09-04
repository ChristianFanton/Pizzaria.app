console.log("script.js carregado com sucesso!");

// Dados globais
let ingredientes = [];
let sabores = []; // Nova estrutura para sabores
let produtos = [];
let custosOperacionais = [];
let editandoIngrediente = null;
let editandoSabor = null;
let editandoProduto = null;
let editandoCusto = null;

// Variáveis para os gráficos
let graficos = {};

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    carregarDadosExemplo();
    configurarEventos();
    atualizarTabelas();
    atualizarMetricas();
    inicializarGraficos();
});

// Configurar eventos
function configurarEventos() {
    // Navegação entre abas
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            mostrarAba(tabId);
        });
    });
}

// Navegação entre abas
function mostrarAba(tabId) {
    // Remover classe active de todas as abas
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Adicionar classe active na aba selecionada
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    document.getElementById(tabId).classList.add('active');
    
    // Atualizar dados se necessário
    if (tabId === 'metricas') {
        atualizarMetricas();
    } else if (tabId === 'graficos') {
        atualizarGraficos();
    }
}

// Carregar dados de exemplo
function carregarDadosExemplo() {
    ingredientes = [
        { id: 'ing001', nome: 'Farinha de Trigo', valor: 3.50, unidade: 'kg' },
        { id: 'ing002', nome: 'Queijo Mussarela', valor: 25.00, unidade: 'kg' },
        { id: 'ing003', nome: 'Molho de Tomate', valor: 8.00, unidade: 'kg' },
        { id: 'ing004', nome: 'Calabresa', valor: 18.00, unidade: 'kg' },
        { id: 'ing005', nome: 'Frango Desfiado', valor: 15.00, unidade: 'kg' },
        { id: 'ing006', nome: 'Catupiry', valor: 35.00, unidade: 'kg' },
        { id: 'ing007', nome: 'Massa de Pizza', valor: 4.00, unidade: 'un' },
        { id: 'ing008', nome: 'Óleo Vegetal', valor: 6.00, unidade: 'lt' },
        { id: 'ing009', nome: 'Batata', valor: 3.00, unidade: 'kg' },
        { id: 'ing010', nome: 'Refrigerante 2L', valor: 7.00, unidade: 'un' },
        { id: 'ing011', nome: 'Cerveja Long Neck', valor: 5.00, unidade: 'un' },
        { id: 'ing012', nome: 'Energético', valor: 8.00, unidade: 'un' },
        { id: 'ing013', nome: 'Presunto', valor: 22.00, unidade: 'kg' },
        { id: 'ing014', nome: 'Bacon', valor: 28.00, unidade: 'kg' },
        { id: 'ing015', nome: 'Camarão', valor: 45.00, unidade: 'kg' },
        { id: 'ing016', nome: 'Salmão', valor: 60.00, unidade: 'kg' },
        { id: 'ing017', nome: 'Borda Catupiry', valor: 5.00, unidade: 'un' },
        { id: 'ing018', nome: 'Borda Cheddar', valor: 4.50, unidade: 'un' }
    ];

    sabores = [
        {
            id: 'sab001',
            nome: 'Margherita',
            estrelas: 1,
            ingredientes: [
                { ingrediente_id: 'ing002', quantidade: 0.25 },
                { ingrediente_id: 'ing003', quantidade: 0.08 }
            ]
        },
        {
            id: 'sab002',
            nome: 'Calabresa',
            estrelas: 1,
            ingredientes: [
                { ingrediente_id: 'ing002', quantidade: 0.25 },
                { ingrediente_id: 'ing003', quantidade: 0.08 },
                { ingrediente_id: 'ing004', quantidade: 0.15 }
            ]
        },
        {
            id: 'sab003',
            nome: 'Frango com Catupiry',
            estrelas: 2,
            ingredientes: [
                { ingrediente_id: 'ing002', quantidade: 0.2 },
                { ingrediente_id: 'ing003', quantidade: 0.08 },
                { ingrediente_id: 'ing005', quantidade: 0.2 },
                { ingrediente_id: 'ing006', quantidade: 0.12 }
            ]
        },
        {
            id: 'sab004',
            nome: 'Bacon',
            estrelas: 2,
            ingredientes: [
                { ingrediente_id: 'ing002', quantidade: 0.25 },
                { ingrediente_id: 'ing003', quantidade: 0.08 },
                { ingrediente_id: 'ing014', quantidade: 0.18 }
            ]
        },
        {
            id: 'sab005',
            nome: 'Camarão',
            estrelas: 3,
            ingredientes: [
                { ingrediente_id: 'ing002', quantidade: 0.2 },
                { ingrediente_id: 'ing003', quantidade: 0.08 },
                { ingrediente_id: 'ing015', quantidade: 0.25 }
            ]
        },
        {
            id: 'sab006',
            nome: 'Salmão',
            estrelas: 3,
            ingredientes: [
                { ingrediente_id: 'ing002', quantidade: 0.2 },
                { ingrediente_id: 'ing003', quantidade: 0.08 },
                { ingrediente_id: 'ing016', quantidade: 0.2 }
            ]
        }
    ];

    produtos = [
        {
            id: 'prod001',
            nome: 'Pizza Grande',
            categoria: 'pizza',
            tamanho: 'G',
            valor_base: 75.00,
            max_sabores: 3,
            sabores_selecionados: [],
            borda: null,
            ingredientes_base: [
                { ingrediente_id: 'ing007', quantidade: 1 }
            ]
        },
        {
            id: 'prod002',
            nome: 'Pizza Média',
            categoria: 'pizza',
            tamanho: 'M',
            valor_base: 65.00,
            max_sabores: 2,
            sabores_selecionados: [],
            borda: null,
            ingredientes_base: [
                { ingrediente_id: 'ing007', quantidade: 0.7 }
            ]
        },
        {
            id: 'prod003',
            nome: 'Fatia',
            categoria: 'pizza',
            tamanho: 'Fatia',
            valor_base: 25.00,
            max_sabores: 1,
            sabores_selecionados: [],
            borda: null,
            ingredientes_base: [
                { ingrediente_id: 'ing007', quantidade: 0.35 }
            ]
        },
        {
            id: 'prod004',
            nome: 'Mini Calzone',
            categoria: 'calzone',
            tamanho: 'Mini',
            valor_base: 35.00,
            max_sabores: 1,
            sabores_selecionados: [],
            borda: null,
            ingredientes_base: [
                { ingrediente_id: 'ing007', quantidade: 0.8 }
            ]
        },
        {
            id: 'prod005',
            nome: 'Calzone Médio',
            categoria: 'calzone',
            tamanho: 'M',
            valor_base: 75.00,
            max_sabores: 2,
            sabores_selecionados: [],
            borda: null,
            ingredientes_base: [
                { ingrediente_id: 'ing007', quantidade: 1.2 }
            ]
        },
        {
            id: 'prod006',
            nome: 'Calzone Grande',
            categoria: 'calzone',
            tamanho: 'G',
            valor_base: 85.00,
            max_sabores: 3,
            sabores_selecionados: [],
            borda: null,
            ingredientes_base: [
                { ingrediente_id: 'ing007', quantidade: 1.5 }
            ]
        },
        {
            id: 'prod007',
            nome: 'Porção de Fritas',
            categoria: 'porcao',
            tamanho: 'Único',
            valor_base: 25.00,
            max_sabores: 0,
            sabores_selecionados: [],
            borda: null,
            ingredientes_base: [
                { ingrediente_id: 'ing009', quantidade: 0.5 },
                { ingrediente_id: 'ing008', quantidade: 0.1 }
            ]
        }
    ];

    custosOperacionais = [
        { id: 'cost001', nome: 'Aluguel', valor: 2500.00, tipo: 'fixo' },
        { id: 'cost002', nome: 'Gás', valor: 300.00, tipo: 'variavel' },
        { id: 'cost003', nome: 'Mão de Obra', valor: 4000.00, tipo: 'fixo' },
        { id: 'cost004', nome: 'Luz', valor: 500.00, tipo: 'variavel' },
        { id: 'cost005', nome: 'Água', valor: 150.00, tipo: 'fixo' },
        { id: 'cost006', nome: 'Taxa Maquininha', valor: 2.5, tipo: 'percentual' }
    ];
}

// Funções para Ingredientes
function adicionarIngrediente() {
    limparFormularioIngrediente();
    editandoIngrediente = null;
}

function limparFormularioIngrediente() {
    document.getElementById('nomeIngrediente').value = '';
    document.getElementById('valorIngrediente').value = '';
    document.getElementById('unidadeIngrediente').value = 'kg';
}

function salvarIngrediente() {
    const nome = document.getElementById('nomeIngrediente').value.trim();
    const valor = parseFloat(document.getElementById('valorIngrediente').value);
    const unidade = document.getElementById('unidadeIngrediente').value;

    if (!nome || isNaN(valor) || valor <= 0) {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }

    if (editandoIngrediente) {
        // Editar ingrediente existente
        const index = ingredientes.findIndex(ing => ing.id === editandoIngrediente);
        if (index !== -1) {
            ingredientes[index] = { ...ingredientes[index], nome, valor, unidade };
        }
        editandoIngrediente = null;
    } else {
        // Adicionar novo ingrediente
        const novoIngrediente = {
            id: 'ing' + Date.now(),
            nome,
            valor,
            unidade
        };
        ingredientes.push(novoIngrediente);
    }

    limparFormularioIngrediente();
    atualizarTabelaIngredientes();
    atualizarSelectIngredientes();
    atualizarMetricas();
}

function editarIngrediente(id) {
    const ingrediente = ingredientes.find(ing => ing.id === id);
    if (ingrediente) {
        document.getElementById('nomeIngrediente').value = ingrediente.nome;
        document.getElementById('valorIngrediente').value = ingrediente.valor;
        document.getElementById('unidadeIngrediente').value = ingrediente.unidade;
        editandoIngrediente = id;
    }
}

function excluirIngrediente(id) {
    if (confirm('Tem certeza que deseja excluir este ingrediente?')) {
        ingredientes = ingredientes.filter(ing => ing.id !== id);
        atualizarTabelaIngredientes();
        atualizarSelectIngredientes();
        atualizarMetricas();
    }
}

function atualizarTabelaIngredientes() {
    const tbody = document.querySelector('#tabelaIngredientes tbody');
    tbody.innerHTML = '';

    ingredientes.forEach(ingrediente => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${ingrediente.nome}</td>
            <td>R$ ${ingrediente.valor.toFixed(2)}</td>
            <td>${ingrediente.unidade}</td>
            <td>
                <button class="btn btn-warning" onclick="editarIngrediente('${ingrediente.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger" onclick="excluirIngrediente('${ingrediente.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Funções para Produtos
function adicionarProduto() {
    limparFormularioProduto();
    editandoProduto = null;
    atualizarSelectIngredientes();
}

function limparFormularioProduto() {
    document.getElementById('nomeProduto').value = '';
    document.getElementById('categoriaProduto').value = 'pizza';
    document.getElementById('tamanhoProduto').value = 'G';
    document.getElementById('valorVendaProduto').value = '';
    document.getElementById('ingredientesProduto').innerHTML = '';
}

function atualizarSelectIngredientes() {
    const selects = document.querySelectorAll('.select-ingrediente');
    selects.forEach(select => {
        select.innerHTML = '<option value="">Selecione um ingrediente</option>';
        ingredientes.forEach(ingrediente => {
            const option = document.createElement('option');
            option.value = ingrediente.id;
            option.textContent = `${ingrediente.nome} (${ingrediente.unidade})`;
            select.appendChild(option);
        });
    });
}

function adicionarIngredienteProduto() {
    const container = document.getElementById('ingredientesProduto');
    const div = document.createElement('div');
    div.className = 'ingrediente-item';
    div.innerHTML = `
        <select class="select-ingrediente">
            <option value="">Selecione um ingrediente</option>
        </select>
        <input type="number" step="0.001" placeholder="Quantidade" class="quantidade-ingrediente">
        <button type="button" class="btn btn-danger" onclick="removerIngredienteProduto(this)">
            <i class="fas fa-trash"></i>
        </button>
    `;
    container.appendChild(div);
    atualizarSelectIngredientes();
}

function removerIngredienteProduto(button) {
    button.parentElement.remove();
}

function calcularCustoProduto(ingredientesProduto) {
    let custo = 0;
    ingredientesProduto.forEach(item => {
        const ingrediente = ingredientes.find(ing => ing.id === item.ingrediente_id);
        if (ingrediente) {
            custo += ingrediente.valor * item.quantidade;
        }
    });
    return custo;
}

function salvarProduto() {
    const nome = document.getElementById('nomeProduto').value.trim();
    const categoria = document.getElementById('categoriaProduto').value;
    const tamanho = document.getElementById('tamanhoProduto').value;
    const valorVenda = parseFloat(document.getElementById('valorVendaProduto').value);

    if (!nome || isNaN(valorVenda) || valorVenda <= 0) {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }

    // Coletar ingredientes
    const ingredientesProduto = [];
    const ingredientesItems = document.querySelectorAll('.ingrediente-item');
    
    ingredientesItems.forEach(item => {
        const ingredienteId = item.querySelector('.select-ingrediente').value;
        const quantidade = parseFloat(item.querySelector('.quantidade-ingrediente').value);
        
        if (ingredienteId && !isNaN(quantidade) && quantidade > 0) {
            ingredientesProduto.push({
                ingrediente_id: ingredienteId,
                quantidade: quantidade
            });
        }
    });

    if (ingredientesProduto.length === 0) {
        alert('Adicione pelo menos um ingrediente ao produto.');
        return;
    }

    if (editandoProduto) {
        // Editar produto existente
        const index = produtos.findIndex(prod => prod.id === editandoProduto);
        if (index !== -1) {
            produtos[index] = {
                ...produtos[index],
                nome,
                categoria,
                tamanho,
                ingredientes: ingredientesProduto,
                valor_venda: valorVenda
            };
        }
        editandoProduto = null;
    } else {
        // Adicionar novo produto
        const novoProduto = {
            id: 'prod' + Date.now(),
            nome,
            categoria,
            tamanho,
            ingredientes: ingredientesProduto,
            valor_venda: valorVenda
        };
        produtos.push(novoProduto);
    }

    limparFormularioProduto();
    atualizarTabelaProdutos();
    atualizarMetricas();
}

function editarProduto(id) {
    const produto = produtos.find(prod => prod.id === id);
    if (produto) {
        document.getElementById('nomeProduto').value = produto.nome;
        document.getElementById('categoriaProduto').value = produto.categoria;
        document.getElementById('tamanhoProduto').value = produto.tamanho;
        document.getElementById('valorVendaProduto').value = produto.valor_venda;
        
        // Limpar ingredientes atuais
        document.getElementById('ingredientesProduto').innerHTML = '';
        
        // Adicionar ingredientes do produto
        produto.ingredientes.forEach(item => {
            adicionarIngredienteProduto();
            const ultimoItem = document.querySelector('.ingrediente-item:last-child');
            ultimoItem.querySelector('.select-ingrediente').value = item.ingrediente_id;
            ultimoItem.querySelector('.quantidade-ingrediente').value = item.quantidade;
        });
        
        editandoProduto = id;
        mostrarAba('produtos');
    }
}

function excluirProduto(id) {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
        produtos = produtos.filter(prod => prod.id !== id);
        atualizarTabelaProdutos();
        atualizarMetricas();
    }
}

function atualizarTabelaProdutos() {
    const tbody = document.querySelector('#tabelaProdutos tbody');
    tbody.innerHTML = '';

    produtos.forEach(produto => {
        const custo = calcularCustoProduto(produto.ingredientes);
        const margem = ((produto.valor_venda - custo) / produto.valor_venda * 100);
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${produto.nome}</td>
            <td>${produto.categoria}</td>
            <td>${produto.tamanho}</td>
            <td>R$ ${custo.toFixed(2)}</td>
            <td>R$ ${produto.valor_venda.toFixed(2)}</td>
            <td>${margem.toFixed(1)}%</td>
            <td>
                <button class="btn btn-warning" onclick="editarProduto('${produto.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger" onclick="excluirProduto('${produto.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Funções para Custos Operacionais
function adicionarCusto() {
    limparFormularioCusto();
    editandoCusto = null;
}

function limparFormularioCusto() {
    document.getElementById('nomeCusto').value = '';
    document.getElementById('valorCusto').value = '';
    document.getElementById('tipoCusto').value = 'fixo';
}

function salvarCusto() {
    const nome = document.getElementById('nomeCusto').value.trim();
    const valor = parseFloat(document.getElementById('valorCusto').value);
    const tipo = document.getElementById('tipoCusto').value;

    if (!nome || isNaN(valor) || valor <= 0) {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }

    if (editandoCusto) {
        // Editar custo existente
        const index = custosOperacionais.findIndex(custo => custo.id === editandoCusto);
        if (index !== -1) {
            custosOperacionais[index] = { ...custosOperacionais[index], nome, valor, tipo };
        }
        editandoCusto = null;
    } else {
        // Adicionar novo custo
        const novoCusto = {
            id: 'cost' + Date.now(),
            nome,
            valor,
            tipo
        };
        custosOperacionais.push(novoCusto);
    }

    limparFormularioCusto();
    atualizarTabelaCustos();
    atualizarMetricas();
}

function editarCusto(id) {
    const custo = custosOperacionais.find(c => c.id === id);
    if (custo) {
        document.getElementById('nomeCusto').value = custo.nome;
        document.getElementById('valorCusto').value = custo.valor;
        document.getElementById('tipoCusto').value = custo.tipo;
        editandoCusto = id;
    }
}

function excluirCusto(id) {
    if (confirm('Tem certeza que deseja excluir este custo?')) {
        custosOperacionais = custosOperacionais.filter(c => c.id !== id);
        atualizarTabelaCustos();
        atualizarMetricas();
    }
}

function atualizarTabelaCustos() {
    const tbody = document.querySelector('#tabelaCustos tbody');
    tbody.innerHTML = '';

    custosOperacionais.forEach(custo => {
        const tr = document.createElement('tr');
        const valorFormatado = custo.tipo === 'percentual' ? 
            `${custo.valor}%` : 
            `R$ ${custo.valor.toFixed(2)}`;
        
        tr.innerHTML = `
            <td>${custo.nome}</td>
            <td>${valorFormatado}</td>
            <td>${custo.tipo}</td>
            <td>
                <button class="btn btn-warning" onclick="editarCusto('${custo.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger" onclick="excluirCusto('${custo.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Funções de Métricas
function atualizarMetricas() {
    const vendasMensais = parseInt(document.getElementById('vendasMensais').value) || 1000;
    const taxaIfood = parseFloat(document.getElementById('taxaIfood').value) || 27;
    
    // Calcular custo total operacional
    let custoTotalOperacional = 0;
    custosOperacionais.forEach(custo => {
        if (custo.tipo === 'fixo' || custo.tipo === 'variavel') {
            custoTotalOperacional += custo.valor;
        }
    });
    
    // Calcular custo por produto
    const custoPorProduto = vendasMensais > 0 ? custoTotalOperacional / vendasMensais : 0;
    
    // Calcular receita total estimada
    let receitaTotalEstimada = 0;
    produtos.forEach(produto => {
        receitaTotalEstimada += produto.valor_venda * (vendasMensais / produtos.length);
    });
    
    // Calcular margem bruta média
    let margemBrutaTotal = 0;
    produtos.forEach(produto => {
        const custoProduto = calcularCustoProduto(produto.ingredientes) + custoPorProduto;
        const margem = ((produto.valor_venda - custoProduto) / produto.valor_venda) * 100;
        margemBrutaTotal += margem;
    });
    const margemBrutaMedia = produtos.length > 0 ? margemBrutaTotal / produtos.length : 0;
    
    // Atualizar interface
    document.getElementById('custoTotalOperacional').textContent = `R$ ${custoTotalOperacional.toFixed(2)}`;
    document.getElementById('custoPorProduto').textContent = `R$ ${custoPorProduto.toFixed(2)}`;
    document.getElementById('receitaTotalEstimada').textContent = `R$ ${receitaTotalEstimada.toFixed(2)}`;
    document.getElementById('margemBrutaMedia').textContent = `${margemBrutaMedia.toFixed(1)}%`;
    
    atualizarTabelaComparacao(custoPorProduto, taxaIfood);
}

function atualizarTabelaComparacao(custoPorProduto, taxaIfood) {
    const tbody = document.querySelector('#tabelaComparacao tbody');
    tbody.innerHTML = '';
    
    produtos.forEach(produto => {
        const custoProduto = calcularCustoProduto(produto.ingredientes) + custoPorProduto;
        const precoAtual = produto.valor_venda;
        const precoSugerido = custoProduto * 2.5; // Margem de 150%
        const precoIfood = precoAtual * (1 + taxaIfood / 100);
        
        const margemAtual = ((precoAtual - custoProduto) / precoAtual) * 100;
        const margemIfood = ((precoIfood - custoProduto - (precoIfood * taxaIfood / 100)) / precoIfood) * 100;
        
        let recomendacao = '';
        let classeRecomendacao = '';
        
        if (margemIfood > 30) {
            recomendacao = 'Recomendado';
            classeRecomendacao = 'recomendacao-positiva';
        } else if (margemIfood > 15) {
            recomendacao = 'Aceitável';
            classeRecomendacao = 'recomendacao-neutra';
        } else {
            recomendacao = 'Não recomendado';
            classeRecomendacao = 'recomendacao-negativa';
        }
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${produto.nome} (${produto.tamanho})</td>
            <td>R$ ${custoProduto.toFixed(2)}</td>
            <td>R$ ${precoAtual.toFixed(2)}</td>
            <td>R$ ${precoSugerido.toFixed(2)}</td>
            <td>R$ ${precoIfood.toFixed(2)}</td>
            <td>${margemAtual.toFixed(1)}%</td>
            <td>${margemIfood.toFixed(1)}%</td>
            <td class="${classeRecomendacao}">${recomendacao}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Funções de Relatórios
function gerarRelatorioPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Configurações
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 20;
    let yPosition = margin;
    
    // Função para adicionar nova página se necessário
    function checkPageBreak(height) {
        if (yPosition + height > pageHeight - margin) {
            doc.addPage();
            yPosition = margin;
        }
    }
    
    // Título
    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    doc.text('RELATÓRIO DE CUSTOS - PIZZARIA', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 15;
    
    // Data
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    doc.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')}`, pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 20;
    
    // Seção Ingredientes
    checkPageBreak(30);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('INGREDIENTES', margin, yPosition);
    yPosition += 10;
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    ingredientes.forEach(ing => {
        checkPageBreak(8);
        doc.text(`• ${ing.nome}: R$ ${ing.valor.toFixed(2)} por ${ing.unidade}`, margin + 5, yPosition);
        yPosition += 6;
    });
    yPosition += 10;
    
    // Seção Produtos
    checkPageBreak(30);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('PRODUTOS E ANÁLISE DE CUSTOS', margin, yPosition);
    yPosition += 10;
    
    const vendasMensais = parseInt(document.getElementById('vendasMensais').value) || 1000;
    let custoTotalOperacional = 0;
    custosOperacionais.forEach(custo => {
        if (custo.tipo === 'fixo' || custo.tipo === 'variavel') {
            custoTotalOperacional += custo.valor;
        }
    });
    const custoPorProduto = vendasMensais > 0 ? custoTotalOperacional / vendasMensais : 0;
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    produtos.forEach(produto => {
        checkPageBreak(20);
        const custoProduto = calcularCustoProduto(produto.ingredientes);
        const custoTotal = custoProduto + custoPorProduto;
        const margem = ((produto.valor_venda - custoTotal) / produto.valor_venda * 100);
        
        doc.setFont(undefined, 'bold');
        doc.text(`${produto.nome} (${produto.tamanho})`, margin + 5, yPosition);
        yPosition += 6;
        
        doc.setFont(undefined, 'normal');
        doc.text(`  Custo Ingredientes: R$ ${custoProduto.toFixed(2)}`, margin + 10, yPosition);
        yPosition += 5;
        doc.text(`  Custo Operacional: R$ ${custoPorProduto.toFixed(2)}`, margin + 10, yPosition);
        yPosition += 5;
        doc.text(`  Custo Total: R$ ${custoTotal.toFixed(2)}`, margin + 10, yPosition);
        yPosition += 5;
        doc.text(`  Preço Venda: R$ ${produto.valor_venda.toFixed(2)}`, margin + 10, yPosition);
        yPosition += 5;
        doc.text(`  Margem: ${margem.toFixed(1)}%`, margin + 10, yPosition);
        yPosition += 8;
    });
    
    // Seção Custos Operacionais
    checkPageBreak(30);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('CUSTOS OPERACIONAIS', margin, yPosition);
    yPosition += 10;
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    custosOperacionais.forEach(custo => {
        checkPageBreak(8);
        const valor = custo.tipo === 'percentual' ? `${custo.valor}%` : `R$ ${custo.valor.toFixed(2)}`;
        doc.text(`• ${custo.nome}: ${valor} (${custo.tipo})`, margin + 5, yPosition);
        yPosition += 6;
    });
    yPosition += 10;
    
    // Análise iFood
    checkPageBreak(30);
    const taxaIfood = parseFloat(document.getElementById('taxaIfood').value) || 27;
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('ANÁLISE IFOOD', margin, yPosition);
    yPosition += 10;
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Taxa iFood: ${taxaIfood}%`, margin + 5, yPosition);
    yPosition += 8;
    
    produtos.forEach(produto => {
        checkPageBreak(15);
        const custoProduto = calcularCustoProduto(produto.ingredientes) + custoPorProduto;
        const precoIfood = produto.valor_venda * (1 + taxaIfood / 100);
        const margemIfood = ((precoIfood - custoProduto - (precoIfood * taxaIfood / 100)) / precoIfood) * 100;
        
        let recomendacao = '';
        if (margemIfood > 30) {
            recomendacao = 'RECOMENDADO';
        } else if (margemIfood > 15) {
            recomendacao = 'ACEITÁVEL';
        } else {
            recomendacao = 'NÃO RECOMENDADO';
        }
        
        doc.text(`${produto.nome} (${produto.tamanho}): R$ ${precoIfood.toFixed(2)} - Margem: ${margemIfood.toFixed(1)}% - ${recomendacao}`, margin + 5, yPosition);
        yPosition += 6;
    });
    
    // Salvar PDF
    doc.save('relatorio_custos_pizzaria.pdf');
}

function gerarPlanilha() {
    const workbook = XLSX.utils.book_new();
    
    // Planilha de Ingredientes
    const ingredientesData = [
        ['Nome', 'Valor (R$)', 'Unidade'],
        ...ingredientes.map(ing => [ing.nome, ing.valor, ing.unidade])
    ];
    const wsIngredientes = XLSX.utils.aoa_to_sheet(ingredientesData);
    XLSX.utils.book_append_sheet(workbook, wsIngredientes, 'Ingredientes');
    
    // Planilha de Produtos
    const vendasMensais = parseInt(document.getElementById('vendasMensais').value) || 1000;
    let custoTotalOperacional = 0;
    custosOperacionais.forEach(custo => {
        if (custo.tipo === 'fixo' || custo.tipo === 'variavel') {
            custoTotalOperacional += custo.valor;
        }
    });
    const custoPorProduto = vendasMensais > 0 ? custoTotalOperacional / vendasMensais : 0;
    
    const produtosData = [
        ['Nome', 'Categoria', 'Tamanho', 'Custo Ingredientes (R$)', 'Custo Operacional (R$)', 'Custo Total (R$)', 'Valor Venda (R$)', 'Margem (%)'],
        ...produtos.map(produto => {
            const custoProduto = calcularCustoProduto(produto.ingredientes);
            const custoTotal = custoProduto + custoPorProduto;
            const margem = ((produto.valor_venda - custoTotal) / produto.valor_venda * 100);
            return [
                produto.nome,
                produto.categoria,
                produto.tamanho,
                custoProduto,
                custoPorProduto,
                custoTotal,
                produto.valor_venda,
                margem
            ];
        })
    ];
    const wsProdutos = XLSX.utils.aoa_to_sheet(produtosData);
    XLSX.utils.book_append_sheet(workbook, wsProdutos, 'Produtos');
    
    // Planilha de Custos Operacionais
    const custosData = [
        ['Nome', 'Valor', 'Tipo'],
        ...custosOperacionais.map(custo => [
            custo.nome,
            custo.tipo === 'percentual' ? `${custo.valor}%` : custo.valor,
            custo.tipo
        ])
    ];
    const wsCustos = XLSX.utils.aoa_to_sheet(custosData);
    XLSX.utils.book_append_sheet(workbook, wsCustos, 'Custos Operacionais');
    
    // Planilha de Análise iFood
    const taxaIfood = parseFloat(document.getElementById('taxaIfood').value) || 27;
    const ifoodData = [
        ['Produto', 'Custo (R$)', 'Preço Atual (R$)', 'Preço iFood (R$)', 'Margem Atual (%)', 'Margem iFood (%)', 'Recomendação'],
        ...produtos.map(produto => {
            const custoProduto = calcularCustoProduto(produto.ingredientes) + custoPorProduto;
            const precoAtual = produto.valor_venda;
            const precoIfood = precoAtual * (1 + taxaIfood / 100);
            const margemAtual = ((precoAtual - custoProduto) / precoAtual) * 100;
            const margemIfood = ((precoIfood - custoProduto - (precoIfood * taxaIfood / 100)) / precoIfood) * 100;
            
            let recomendacao = '';
            if (margemIfood > 30) {
                recomendacao = 'Recomendado';
            } else if (margemIfood > 15) {
                recomendacao = 'Aceitável';
            } else {
                recomendacao = 'Não recomendado';
            }
            
            return [
                `${produto.nome} (${produto.tamanho})`,
                custoProduto,
                precoAtual,
                precoIfood,
                margemAtual,
                margemIfood,
                recomendacao
            ];
        })
    ];
    const wsIfood = XLSX.utils.aoa_to_sheet(ifoodData);
    XLSX.utils.book_append_sheet(workbook, wsIfood, 'Análise iFood');
    
    // Salvar arquivo
    XLSX.writeFile(workbook, 'dados_pizzaria.xlsx');
}

function gerarAnalisePrecos() {
    const vendasMensais = parseInt(document.getElementById('vendasMensais').value) || 1000;
    const taxaIfood = parseFloat(document.getElementById('taxaIfood').value) || 27;
    
    let custoTotalOperacional = 0;
    custosOperacionais.forEach(custo => {
        if (custo.tipo === 'fixo' || custo.tipo === 'variavel') {
            custoTotalOperacional += custo.valor;
        }
    });
    const custoPorProduto = vendasMensais > 0 ? custoTotalOperacional / vendasMensais : 0;
    
    let analise = 'ANÁLISE DETALHADA DE PREÇOS - PIZZARIA\n';
    analise += '==========================================\n\n';
    
    analise += `Data: ${new Date().toLocaleDateString('pt-BR')}\n`;
    analise += `Vendas mensais estimadas: ${vendasMensais} produtos\n`;
    analise += `Taxa iFood: ${taxaIfood}%\n`;
    analise += `Custo operacional total: R$ ${custoTotalOperacional.toFixed(2)}\n`;
    analise += `Custo operacional por produto: R$ ${custoPorProduto.toFixed(2)}\n\n`;
    
    analise += 'RESUMO EXECUTIVO:\n';
    analise += '-----------------\n';
    
    // Calcular métricas gerais
    let receitaTotal = 0;
    let custoTotal = 0;
    let produtosRecomendadosIfood = 0;
    
    produtos.forEach(produto => {
        const custoProduto = calcularCustoProduto(produto.ingredientes) + custoPorProduto;
        const precoIfood = produto.valor_venda * (1 + taxaIfood / 100);
        const margemIfood = ((precoIfood - custoProduto - (precoIfood * taxaIfood / 100)) / precoIfood) * 100;
        
        receitaTotal += produto.valor_venda;
        custoTotal += custoProduto;
        
        if (margemIfood > 30) {
            produtosRecomendadosIfood++;
        }
    });
    
    const margemGeralAtual = ((receitaTotal - custoTotal) / receitaTotal) * 100;
    
    analise += `• Margem geral atual: ${margemGeralAtual.toFixed(1)}%\n`;
    analise += `• Produtos recomendados para iFood: ${produtosRecomendadosIfood} de ${produtos.length}\n`;
    analise += `• Receita total estimada: R$ ${receitaTotal.toFixed(2)}\n`;
    analise += `• Custo total estimado: R$ ${custoTotal.toFixed(2)}\n\n`;
    
    analise += 'ANÁLISE POR PRODUTO:\n';
    analise += '--------------------\n';
    
    produtos.forEach(produto => {
        const custoProduto = calcularCustoProduto(produto.ingredientes);
        const custoTotalProduto = custoProduto + custoPorProduto;
        const precoAtual = produto.valor_venda;
        const precoIfood = precoAtual * (1 + taxaIfood / 100);
        const margemAtual = ((precoAtual - custoTotalProduto) / precoAtual) * 100;
        const margemIfood = ((precoIfood - custoTotalProduto - (precoIfood * taxaIfood / 100)) / precoIfood) * 100;
        const lucroAtual = precoAtual - custoTotalProduto;
        const lucroIfood = precoIfood - custoTotalProduto - (precoIfood * taxaIfood / 100);
        
        analise += `\n${produto.nome} (${produto.tamanho}):\n`;
        analise += `  Custo ingredientes: R$ ${custoProduto.toFixed(2)}\n`;
        analise += `  Custo operacional: R$ ${custoPorProduto.toFixed(2)}\n`;
        analise += `  Custo total: R$ ${custoTotalProduto.toFixed(2)}\n`;
        analise += `  Preço atual: R$ ${precoAtual.toFixed(2)}\n`;
        analise += `  Preço no iFood: R$ ${precoIfood.toFixed(2)}\n`;
        analise += `  Margem atual: ${margemAtual.toFixed(1)}%\n`;
        analise += `  Margem no iFood: ${margemIfood.toFixed(1)}%\n`;
        analise += `  Lucro atual: R$ ${lucroAtual.toFixed(2)}\n`;
        analise += `  Lucro no iFood: R$ ${lucroIfood.toFixed(2)}\n`;
        
        if (margemIfood > 30) {
            analise += `  Status: ✅ RECOMENDADO para iFood\n`;
        } else if (margemIfood > 15) {
            analise += `  Status: ⚠️ ACEITÁVEL para iFood\n`;
        } else {
            analise += `  Status: ❌ NÃO RECOMENDADO para iFood\n`;
        }
        
        // Sugestões
        if (margemAtual < 30) {
            const precoSugerido = custoTotalProduto / 0.7; // 30% de margem
            analise += `  Sugestão: Considere aumentar o preço para R$ ${precoSugerido.toFixed(2)} (margem 30%)\n`;
        }
    });
    
    analise += '\nRECOMENDAÇÕES GERAIS:\n';
    analise += '---------------------\n';
    
    if (produtosRecomendadosIfood < produtos.length / 2) {
        analise += '• Muitos produtos têm margem baixa no iFood. Considere:\n';
        analise += '  - Revisar preços dos produtos\n';
        analise += '  - Negociar taxa menor com o iFood\n';
        analise += '  - Focar vendas no balcão\n\n';
    }
    
    if (margemGeralAtual < 40) {
        analise += '• Margem geral baixa. Considere:\n';
        analise += '  - Revisar custos operacionais\n';
        analise += '  - Otimizar receitas dos produtos\n';
        analise += '  - Aumentar preços gradualmente\n\n';
    }
    
    const maiorCustoOperacional = custosOperacionais
        .filter(c => c.tipo !== 'percentual')
        .reduce((max, custo) => custo.valor > max.valor ? custo : max, { valor: 0 });
    
    if (maiorCustoOperacional.valor > custoTotalOperacional * 0.4) {
        analise += `• ${maiorCustoOperacional.nome} representa um custo alto. Considere renegociar.\n\n`;
    }
    
    analise += `\nRelatório gerado em: ${new Date().toLocaleString('pt-BR')}\n`;
    
    const blob = new Blob([analise], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'analise_detalhada_precos_pizzaria.txt';
    a.click();
    URL.revokeObjectURL(url);
}

function gerarConteudoRelatorio() {
    const vendasMensais = parseInt(document.getElementById('vendasMensais').value) || 1000;
    const taxaIfood = parseFloat(document.getElementById('taxaIfood').value) || 27;
    
    let relatorio = 'RELATÓRIO DE CUSTOS - PIZZARIA\n';
    relatorio += '=====================================\n\n';
    
    relatorio += 'INGREDIENTES:\n';
    relatorio += '-------------\n';
    ingredientes.forEach(ing => {
        relatorio += `${ing.nome}: R$ ${ing.valor.toFixed(2)} por ${ing.unidade}\n`;
    });
    
    relatorio += '\nPRODUTOS:\n';
    relatorio += '---------\n';
    produtos.forEach(produto => {
        const custo = calcularCustoProduto(produto.ingredientes);
        const margem = ((produto.valor_venda - custo) / produto.valor_venda * 100);
        relatorio += `${produto.nome} (${produto.tamanho}): Custo R$ ${custo.toFixed(2)}, Venda R$ ${produto.valor_venda.toFixed(2)}, Margem ${margem.toFixed(1)}%\n`;
    });
    
    relatorio += '\nCUSTOS OPERACIONAIS:\n';
    relatorio += '--------------------\n';
    custosOperacionais.forEach(custo => {
        const valor = custo.tipo === 'percentual' ? `${custo.valor}%` : `R$ ${custo.valor.toFixed(2)}`;
        relatorio += `${custo.nome}: ${valor} (${custo.tipo})\n`;
    });
    
    return relatorio;
}

function gerarAnaliseDetalhada() {
    const vendasMensais = parseInt(document.getElementById('vendasMensais').value) || 1000;
    const taxaIfood = parseFloat(document.getElementById('taxaIfood').value) || 27;
    
    let analise = 'ANÁLISE DE PREÇOS - PIZZARIA\n';
    analise += '=============================\n\n';
    
    analise += `Vendas mensais estimadas: ${vendasMensais} produtos\n`;
    analise += `Taxa iFood: ${taxaIfood}%\n\n`;
    
    analise += 'ANÁLISE POR PRODUTO:\n';
    analise += '--------------------\n';
    
    produtos.forEach(produto => {
        const custoProduto = calcularCustoProduto(produto.ingredientes);
        const precoAtual = produto.valor_venda;
        const precoIfood = precoAtual * (1 + taxaIfood / 100);
        const margemIfood = ((precoIfood - custoProduto - (precoIfood * taxaIfood / 100)) / precoIfood) * 100;
        
        analise += `\n${produto.nome} (${produto.tamanho}):\n`;
        analise += `  Custo: R$ ${custoProduto.toFixed(2)}\n`;
        analise += `  Preço atual: R$ ${precoAtual.toFixed(2)}\n`;
        analise += `  Preço no iFood: R$ ${precoIfood.toFixed(2)}\n`;
        analise += `  Margem no iFood: ${margemIfood.toFixed(1)}%\n`;
        
        if (margemIfood > 30) {
            analise += `  Status: ✅ RECOMENDADO para iFood\n`;
        } else if (margemIfood > 15) {
            analise += `  Status: ⚠️ ACEITÁVEL para iFood\n`;
        } else {
            analise += `  Status: ❌ NÃO RECOMENDADO para iFood\n`;
        }
    });
    
    return analise;
}

// Atualizar todas as tabelas
function atualizarTabelas() {
    atualizarTabelaIngredientes();
    atualizarTabelaSabores();
    atualizarTabelaProdutosMontados();
    atualizarTabelaCustos();
}



// Funções de Gráficos
function inicializarGraficos() {
    // Configuração padrão para todos os gráficos
    Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = '#495057';
    
    criarGraficoCustosOperacionais();
    criarGraficoMargemProdutos();
    criarGraficoComparacaoPrecos();
    criarGraficoCustoIngredientes();
    criarGraficoRentabilidade();
    criarGraficoVendasCategoria();
}

function atualizarGraficos() {
    // Destruir gráficos existentes
    Object.values(graficos).forEach(grafico => {
        if (grafico) {
            grafico.destroy();
        }
    });
    
    // Recriar todos os gráficos
    inicializarGraficos();
    gerarInsights();
}

function criarGraficoCustosOperacionais() {
    const ctx = document.getElementById('graficoCustosOperacionais').getContext('2d');
    
    const custosFixos = custosOperacionais.filter(c => c.tipo === 'fixo');
    const custosVariaveis = custosOperacionais.filter(c => c.tipo === 'variavel');
    
    const labels = custosOperacionais.filter(c => c.tipo !== 'percentual').map(c => c.nome);
    const valores = custosOperacionais.filter(c => c.tipo !== 'percentual').map(c => c.valor);
    
    const cores = [
        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', 
        '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
    ];
    
    graficos.custosOperacionais = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: valores,
                backgroundColor: cores.slice(0, labels.length),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: R$ ${context.parsed.toFixed(2)} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function criarGraficoMargemProdutos() {
    const ctx = document.getElementById('graficoMargemProdutos').getContext('2d');
    
    const vendasMensais = parseInt(document.getElementById('vendasMensais').value) || 1000;
    let custoTotalOperacional = 0;
    custosOperacionais.forEach(custo => {
        if (custo.tipo === 'fixo' || custo.tipo === 'variavel') {
            custoTotalOperacional += custo.valor;
        }
    });
    const custoPorProduto = vendasMensais > 0 ? custoTotalOperacional / vendasMensais : 0;
    
    const labels = produtos.map(p => `${p.nome} (${p.tamanho})`);
    const margens = produtos.map(produto => {
        const custoProduto = calcularCustoProduto(produto.ingredientes) + custoPorProduto;
        return ((produto.valor_venda - custoProduto) / produto.valor_venda * 100);
    });
    
    graficos.margemProdutos = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Margem de Lucro (%)',
                data: margens,
                backgroundColor: margens.map(m => m > 50 ? '#27ae60' : m > 30 ? '#f39c12' : '#e74c3c'),
                borderColor: margens.map(m => m > 50 ? '#229954' : m > 30 ? '#e67e22' : '#c0392b'),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Margem: ${context.parsed.y.toFixed(1)}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45
                    }
                }
            }
        }
    });
}

function criarGraficoComparacaoPrecos() {
    const ctx = document.getElementById('graficoComparacaoPrecos').getContext('2d');
    
    const taxaIfood = parseFloat(document.getElementById('taxaIfood').value) || 27;
    const labels = produtos.map(p => `${p.nome} (${p.tamanho})`);
    const precosAtuais = produtos.map(p => p.valor_venda);
    const precosIfood = produtos.map(p => p.valor_venda * (1 + taxaIfood / 100));
    
    graficos.comparacaoPrecos = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Preço Atual',
                    data: precosAtuais,
                    backgroundColor: '#3498db',
                    borderColor: '#2980b9',
                    borderWidth: 2
                },
                {
                    label: 'Preço iFood',
                    data: precosIfood,
                    backgroundColor: '#e74c3c',
                    borderColor: '#c0392b',
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: R$ ${context.parsed.y.toFixed(2)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + value.toFixed(2);
                        }
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45
                    }
                }
            }
        }
    });
}

function criarGraficoCustoIngredientes() {
    const ctx = document.getElementById('graficoCustoIngredientes').getContext('2d');
    
    const labels = produtos.map(p => `${p.nome} (${p.tamanho})`);
    const custos = produtos.map(produto => calcularCustoProduto(produto.ingredientes));
    
    graficos.custoIngredientes = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Custo dos Ingredientes (R$)',
                data: custos,
                backgroundColor: '#9b59b6',
                borderColor: '#8e44ad',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Custo: R$ ${context.parsed.x.toFixed(2)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + value.toFixed(2);
                        }
                    }
                }
            }
        }
    });
}

function criarGraficoRentabilidade() {
    const ctx = document.getElementById('graficoRentabilidade').getContext('2d');
    
    const vendasMensais = parseInt(document.getElementById('vendasMensais').value) || 1000;
    let custoTotalOperacional = 0;
    custosOperacionais.forEach(custo => {
        if (custo.tipo === 'fixo' || custo.tipo === 'variavel') {
            custoTotalOperacional += custo.valor;
        }
    });
    const custoPorProduto = vendasMensais > 0 ? custoTotalOperacional / vendasMensais : 0;
    
    const labels = produtos.map(p => `${p.nome} (${p.tamanho})`);
    const lucros = produtos.map(produto => {
        const custoProduto = calcularCustoProduto(produto.ingredientes) + custoPorProduto;
        return produto.valor_venda - custoProduto;
    });
    
    graficos.rentabilidade = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Lucro por Produto (R$)',
                data: lucros,
                borderColor: '#27ae60',
                backgroundColor: 'rgba(39, 174, 96, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#27ae60',
                pointBorderColor: '#229954',
                pointBorderWidth: 2,
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Lucro: R$ ${context.parsed.y.toFixed(2)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + value.toFixed(2);
                        }
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45
                    }
                }
            }
        }
    });
}

function criarGraficoVendasCategoria() {
    const ctx = document.getElementById('graficoVendasCategoria').getContext('2d');
    
    // Agrupar produtos por categoria
    const categorias = {};
    produtos.forEach(produto => {
        if (!categorias[produto.categoria]) {
            categorias[produto.categoria] = {
                quantidade: 0,
                receita: 0
            };
        }
        categorias[produto.categoria].quantidade += 1;
        categorias[produto.categoria].receita += produto.valor_venda;
    });
    
    const labels = Object.keys(categorias);
    const receitas = Object.values(categorias).map(c => c.receita);
    
    graficos.vendasCategoria = new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels: labels.map(l => l.charAt(0).toUpperCase() + l.slice(1)),
            datasets: [{
                data: receitas,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 205, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(153, 102, 255, 0.7)'
                ],
                borderColor: [
                    'rgb(255, 99, 132)',
                    'rgb(54, 162, 235)',
                    'rgb(255, 205, 86)',
                    'rgb(75, 192, 192)',
                    'rgb(153, 102, 255)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: R$ ${context.parsed.toFixed(2)} (${percentage}%)`;
                        }
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + value.toFixed(0);
                        }
                    }
                }
            }
        }
    });
}

function gerarInsights() {
    const container = document.getElementById('insightsContainer');
    container.innerHTML = '';
    
    const insights = [];
    
    // Análise de margem
    const vendasMensais = parseInt(document.getElementById('vendasMensais').value) || 1000;
    let custoTotalOperacional = 0;
    custosOperacionais.forEach(custo => {
        if (custo.tipo === 'fixo' || custo.tipo === 'variavel') {
            custoTotalOperacional += custo.valor;
        }
    });
    const custoPorProduto = vendasMensais > 0 ? custoTotalOperacional / vendasMensais : 0;
    
    // Produto mais rentável
    let produtoMaisRentavel = null;
    let maiorLucro = -Infinity;
    
    produtos.forEach(produto => {
        const custoProduto = calcularCustoProduto(produto.ingredientes) + custoPorProduto;
        const lucro = produto.valor_venda - custoProduto;
        if (lucro > maiorLucro) {
            maiorLucro = lucro;
            produtoMaisRentavel = produto;
        }
    });
    
    if (produtoMaisRentavel) {
        insights.push({
            tipo: 'success',
            titulo: 'Produto Mais Rentável',
            descricao: `${produtoMaisRentavel.nome} (${produtoMaisRentavel.tamanho}) gera o maior lucro: R$ ${maiorLucro.toFixed(2)} por unidade.`
        });
    }
    
    // Produto com menor margem
    let produtoMenorMargem = null;
    let menorMargem = Infinity;
    
    produtos.forEach(produto => {
        const custoProduto = calcularCustoProduto(produto.ingredientes) + custoPorProduto;
        const margem = ((produto.valor_venda - custoProduto) / produto.valor_venda) * 100;
        if (margem < menorMargem) {
            menorMargem = margem;
            produtoMenorMargem = produto;
        }
    });
    
    if (produtoMenorMargem && menorMargem < 30) {
        insights.push({
            tipo: 'warning',
            titulo: 'Atenção: Margem Baixa',
            descricao: `${produtoMenorMargem.nome} (${produtoMenorMargem.tamanho}) tem margem de apenas ${menorMargem.toFixed(1)}%. Considere revisar o preço.`
        });
    }
    
    // Análise de custos operacionais
    const custoMaiorOperacional = custosOperacionais
        .filter(c => c.tipo !== 'percentual')
        .reduce((max, custo) => custo.valor > max.valor ? custo : max, { valor: 0 });
    
    if (custoMaiorOperacional.valor > 0) {
        const percentualCusto = (custoMaiorOperacional.valor / custoTotalOperacional) * 100;
        insights.push({
            tipo: 'info',
            titulo: 'Maior Custo Operacional',
            descricao: `${custoMaiorOperacional.nome} representa ${percentualCusto.toFixed(1)}% dos custos operacionais (R$ ${custoMaiorOperacional.valor.toFixed(2)}).`
        });
    }
    
    // Análise iFood
    const taxaIfood = parseFloat(document.getElementById('taxaIfood').value) || 27;
    const produtosNaoRecomendadosIfood = produtos.filter(produto => {
        const custoProduto = calcularCustoProduto(produto.ingredientes) + custoPorProduto;
        const precoIfood = produto.valor_venda * (1 + taxaIfood / 100);
        const margemIfood = ((precoIfood - custoProduto - (precoIfood * taxaIfood / 100)) / precoIfood) * 100;
        return margemIfood < 15;
    });
    
    if (produtosNaoRecomendadosIfood.length > 0) {
        insights.push({
            tipo: 'danger',
            titulo: 'Produtos Não Recomendados para iFood',
            descricao: `${produtosNaoRecomendadosIfood.length} produto(s) têm margem muito baixa no iFood. Considere ajustar os preços.`
        });
    }
    
    // Renderizar insights
    insights.forEach(insight => {
        const div = document.createElement('div');
        div.className = `insight-card ${insight.tipo}`;
        div.innerHTML = `
            <h4>${insight.titulo}</h4>
            <p>${insight.descricao}</p>
        `;
        container.appendChild(div);
    });
    
    if (insights.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #7f8c8d;">Nenhum insight disponível no momento.</p>';
    }
}

