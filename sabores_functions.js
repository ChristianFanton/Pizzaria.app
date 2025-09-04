// Funções para Sabores
function adicionarSabor() {
    limparFormularioSabor();
    editandoSabor = null;
}

function adicionarIngredienteSabor() {
    const container = document.getElementById('ingredientesSabor');
    const div = document.createElement('div');
    div.className = 'ingrediente-item';
    
    div.innerHTML = `
        <select class="ingrediente-select">
            <option value="">Selecione um ingrediente</option>
            ${ingredientes.map(ing => `<option value="${ing.id}">${ing.nome} (${ing.unidade})</option>`).join('')}
        </select>
        <input type="number" class="quantidade-input" placeholder="Quantidade" step="0.01" min="0">
        <button type="button" class="btn btn-danger btn-sm" onclick="removerIngredienteSabor(this)">
            <i class="fas fa-trash"></i>
        </button>
    `;
    
    container.appendChild(div);
}

function removerIngredienteSabor(button) {
    button.parentElement.remove();
}

function salvarSabor() {
    const nome = document.getElementById('nomeSabor').value.trim();
    const estrelas = parseInt(document.getElementById('estrelasSabor').value);
    
    if (!nome) {
        alert('Por favor, preencha o nome do sabor.');
        return;
    }
    
    const ingredientesItems = document.querySelectorAll('#ingredientesSabor .ingrediente-item');
    const ingredientesSabor = [];
    
    for (let item of ingredientesItems) {
        const ingredienteSelect = item.querySelector('.ingrediente-select');
        const quantidadeInput = item.querySelector('.quantidade-input');
        
        if (ingredienteSelect.value && quantidadeInput.value) {
            ingredientesSabor.push({
                ingrediente_id: ingredienteSelect.value,
                quantidade: parseFloat(quantidadeInput.value)
            });
        }
    }
    
    if (ingredientesSabor.length === 0) {
        alert('Por favor, adicione pelo menos um ingrediente ao sabor.');
        return;
    }
    
    const sabor = {
        id: editandoSabor ? editandoSabor.id : 'sab' + Date.now(),
        nome: nome,
        estrelas: estrelas,
        ingredientes: ingredientesSabor
    };
    
    if (editandoSabor) {
        const index = sabores.findIndex(s => s.id === editandoSabor.id);
        sabores[index] = sabor;
        editandoSabor = null;
    } else {
        sabores.push(sabor);
    }
    
    atualizarTabelaSabores();
    limparFormularioSabor();
    alert('Sabor salvo com sucesso!');
}

function editarSabor(id) {
    const sabor = sabores.find(s => s.id === id);
    if (!sabor) return;
    
    editandoSabor = sabor;
    
    document.getElementById('nomeSabor').value = sabor.nome;
    document.getElementById('estrelasSabor').value = sabor.estrelas;
    
    // Limpar ingredientes atuais
    document.getElementById('ingredientesSabor').innerHTML = '';
    
    // Adicionar ingredientes do sabor
    sabor.ingredientes.forEach(ing => {
        adicionarIngredienteSabor();
        const items = document.querySelectorAll('#ingredientesSabor .ingrediente-item');
        const lastItem = items[items.length - 1];
        lastItem.querySelector('.ingrediente-select').value = ing.ingrediente_id;
        lastItem.querySelector('.quantidade-input').value = ing.quantidade;
    });
    
    // Mudar para a aba de sabores
    mostrarAba('sabores');
}

function excluirSabor(id) {
    if (confirm('Tem certeza que deseja excluir este sabor?')) {
        sabores = sabores.filter(s => s.id !== id);
        atualizarTabelaSabores();
        alert('Sabor excluído com sucesso!');
    }
}

function limparFormularioSabor() {
    document.getElementById('nomeSabor').value = '';
    document.getElementById('estrelasSabor').value = '1';
    document.getElementById('ingredientesSabor').innerHTML = '';
}

function atualizarTabelaSabores() {
    const tbody = document.querySelector('#tabelaSabores tbody');
    tbody.innerHTML = '';
    
    sabores.forEach(sabor => {
        const custo = calcularCustoSabor(sabor);
        const adicional = getAdicionalPorEstrelas(sabor.estrelas);
        const estrelas = '⭐'.repeat(sabor.estrelas);
        
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${sabor.nome}</td>
            <td>${estrelas}</td>
            <td>R$ ${adicional.toFixed(2)}</td>
            <td>R$ ${custo.toFixed(2)}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editarSabor('${sabor.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger btn-sm" onclick="excluirSabor('${sabor.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
    });
}

function calcularCustoSabor(sabor) {
    let custo = 0;
    sabor.ingredientes.forEach(ing => {
        const ingrediente = ingredientes.find(i => i.id === ing.ingrediente_id);
        if (ingrediente) {
            custo += ingrediente.valor * ing.quantidade;
        }
    });
    return custo;
}

function getAdicionalPorEstrelas(estrelas) {
    switch (estrelas) {
        case 1: return 0;
        case 2: return 8;
        case 3: return 15;
        default: return 0;
    }
}

