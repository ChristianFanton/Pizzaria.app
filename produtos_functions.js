// Array para armazenar produtos montados
let produtosMontados = [];

// Funções para Produtos
function montarProduto() {
    limparFormularioProduto();
    atualizarOpcoesProduto();
}

function atualizarOpcoesProduto() {
    const tipoProdutoId = document.getElementById('tipoProduto').value;
    const produto = produtos.find(p => p.id === tipoProdutoId);
    
    if (!produto) return;
    
    // Mostrar/ocultar seções baseado no tipo de produto
    const saboresSection = document.getElementById('saboresProduto');
    const bordaSection = document.getElementById('bordaProduto');
    
    if (produto.max_sabores > 0) {
        saboresSection.style.display = 'block';
        document.querySelector('#saboresProduto h3').textContent = 
            `Sabores Selecionados (máximo ${produto.max_sabores})`;
    } else {
        saboresSection.style.display = 'none';
    }
    
    // Mostrar borda apenas para pizzas e calzones
    if (produto.categoria === 'pizza' || produto.categoria === 'calzone') {
        bordaSection.style.display = 'block';
    } else {
        bordaSection.style.display = 'none';
    }
    
    // Limpar sabores selecionados
    document.getElementById('saboresSelecionados').innerHTML = '';
    document.getElementById('bordaSelecionada').value = '';
    
    atualizarResumoProduto();
}

function adicionarSaborProduto() {
    const tipoProdutoId = document.getElementById('tipoProduto').value;
    const produto = produtos.find(p => p.id === tipoProdutoId);
    
    if (!produto) return;
    
    const saboresSelecionados = document.querySelectorAll('#saboresSelecionados .sabor-item');
    
    if (saboresSelecionados.length >= produto.max_sabores) {
        alert(`Este produto permite no máximo ${produto.max_sabores} sabor(es).`);
        return;
    }
    
    const container = document.getElementById('saboresSelecionados');
    const div = document.createElement('div');
    div.className = 'sabor-item';
    
    div.innerHTML = `        <select class="sabor-select" onchange="atualizarResumoProduto()">
            <option value="">Selecione um sabor</option>
            ${sabores.map(sabor => {
                const estrelas = '⭐'.repeat(sabor.estrelas);
                const adicional = getAdicionalPorEstrelas(sabor.estrelas);
                return `<option value="${sabor.id}">${sabor.nome} ${estrelas} (+R$ ${adicional.toFixed(2)})</option>`;
            }).join('')}
        </select>
        <input type="number" class="proporcao-input" placeholder="Proporção" value="1" min="1" max="3" onchange="atualizarResumoProduto()">
        <button type="button" class="btn btn-danger btn-sm" onclick="removerSaborProduto(this)">
            <i class="fas fa-trash"></i>
        </button>
    `;
    
    container.appendChild(div);
    atualizarResumoProduto();
}

function removerSaborProduto(button) {
    button.parentElement.remove();
    atualizarResumoProduto();
}

function atualizarResumoProduto() {
    const tipoProdutoId = document.getElementById('tipoProduto').value;
    const produto = produtos.find(p => p.id === tipoProdutoId);
    
    if (!produto) return;
    
    // Calcular valor base
    const valorBase = produto.valor_base;
    document.getElementById('valorBase').textContent = `R$ ${valorBase.toFixed(2)}`;
    
    // Calcular adicional por sabores (regra: sempre cobrar o sabor de maior valor)
    const saboresSelecionados = document.querySelectorAll('#saboresSelecionados .sabor-item');
    let maiorAdicional = 0;
    let custoSabores = 0;
    
    saboresSelecionados.forEach(item => {
        const saborSelect = item.querySelector('.sabor-select');
        const proporcaoInput = item.querySelector('.proporcao-input');
        
        if (saborSelect && saborSelect.value) {
            const sabor = sabores.find(s => s.id === saborSelect.value);
            if (sabor) {
                const adicional = getAdicionalPorEstrelas(sabor.estrelas);
                if (adicional > maiorAdicional) {
                    maiorAdicional = adicional;
                }
                
                // Calcular custo do sabor proporcional
                const proporcao = proporcaoInput ? (parseFloat(proporcaoInput.value) || 1) : 1;
                const custoSabor = calcularCustoSabor(sabor);
                custoSabores += (custoSabor * proporcao) / getTotalProporcoes();
            }
        }
    });
    
    document.getElementById('adicionalSabores').textContent = `R$ ${maiorAdicional.toFixed(2)}`;
    
    // Calcular adicional por borda
    const bordaSelecionada = document.getElementById('bordaSelecionada').value;
    let adicionalBorda = 0;
    let custoBorda = 0;
    
    if (bordaSelecionada) {
        const ingredienteBorda = ingredientes.find(i => i.id === bordaSelecionada);
        if (ingredienteBorda) {
            adicionalBorda = ingredienteBorda.valor;
            custoBorda = ingredienteBorda.valor; // Assumindo que o custo da borda é o mesmo que o valor
        }
    }
    
    document.getElementById('adicionalBorda').textContent = `R$ ${adicionalBorda.toFixed(2)}`;
    
    // Calcular valor final de venda
    const valorFinalVenda = valorBase + maiorAdicional + adicionalBorda;
    document.getElementById('valorFinalVenda').textContent = `R$ ${valorFinalVenda.toFixed(2)}`;
    
    // Calcular custo total
    let custoBase = 0;
    produto.ingredientes_base.forEach(ing => {
        const ingrediente = ingredientes.find(i => i.id === ing.ingrediente_id);
        if (ingrediente) {
            custoBase += ingrediente.valor * ing.quantidade;
        }
    });
    
    const custoOperacionalPorProduto = calcularCustoOperacionalPorProduto();
    const custoTotal = custoBase + custoSabores + custoBorda + custoOperacionalPorProduto;
    document.getElementById('custoTotal').textContent = `R$ ${custoTotal.toFixed(2)}`;
    
    // Calcular margem de lucro
    const margem = custoTotal > 0 ? ((valorFinalVenda - custoTotal) / valorFinalVenda) * 100 : 0;
    document.getElementById('margemLucro').textContent = `${margem.toFixed(1)}%`;
}

function getTotalProporcoes() {
    const saboresSelecionados = document.querySelectorAll('#saboresSelecionados .sabor-item');
    let total = 0;
    
    saboresSelecionados.forEach(item => {
        const proporcaoInput = item.querySelector('.proporcao-input');
        total += parseFloat(proporcaoInput.value) || 1;
    });
    
    return total || 1;
}

function salvarProdutoMontado() {
    const tipoProdutoId = document.getElementById('tipoProduto').value;
    const produto = produtos.find(p => p.id === tipoProdutoId);
    
    if (!produto) {
        alert('Selecione um tipo de produto.');
        return;
    }
    
    // Coletar sabores selecionados
    const saboresSelecionados = [];
    const saboresItems = document.querySelectorAll('#saboresSelecionados .sabor-item');
    
    saboresItems.forEach(item => {
        const saborSelect = item.querySelector('.sabor-select');
        const proporcaoInput = item.querySelector('.proporcao-input');
        
        if (saborSelect.value) {
            saboresSelecionados.push({
                sabor_id: saborSelect.value,
                proporcao: parseFloat(proporcaoInput.value) || 1
            });
        }
    });
    
    // Validar sabores para produtos que requerem
    if (produto.max_sabores > 0 && saboresSelecionados.length === 0) {
        alert('Selecione pelo menos um sabor para este produto.');
        return;
    }
    
    // Coletar borda selecionada
    const bordaSelecionada = document.getElementById('bordaSelecionada').value || null;
    
    // Calcular valores
    const valorBase = produto.valor_base;
    let maiorAdicional = 0;
    
    saboresSelecionados.forEach(item => {
        const sabor = sabores.find(s => s.id === item.sabor_id);
        if (sabor) {
            const adicional = getAdicionalPorEstrelas(sabor.estrelas);
            if (adicional > maiorAdicional) {
                maiorAdicional = adicional;
            }
        }
    });
    
    let adicionalBorda = 0;
    if (bordaSelecionada) {
        const ingredienteBorda = ingredientes.find(i => i.id === bordaSelecionada);
        if (ingredienteBorda) {
            adicionalBorda = ingredienteBorda.valor;
        }
    }
    
    const valorFinalVenda = valorBase + maiorAdicional + adicionalBorda;
    
    // Calcular custo total
    let custoBase = 0;
    produto.ingredientes_base.forEach(ing => {
        const ingrediente = ingredientes.find(i => i.id === ing.ingrediente_id);
        if (ingrediente) {
            custoBase += ingrediente.valor * ing.quantidade;
        }
    });
    
    let custoSabores = 0;
    const totalProporcoes = saboresSelecionados.reduce((sum, item) => sum + item.proporcao, 0) || 1;
    
    saboresSelecionados.forEach(item => {
        const sabor = sabores.find(s => s.id === item.sabor_id);
        if (sabor) {
            const custoSabor = calcularCustoSabor(sabor);
            custoSabores += (custoSabor * item.proporcao) / totalProporcoes;
        }
    });
    
    let custoBorda = 0;
    if (bordaSelecionada) {
        const ingredienteBorda = ingredientes.find(i => i.id === bordaSelecionada);
        if (ingredienteBorda) {
            custoBorda = ingredienteBorda.valor;
        }
    }
    
    const custoOperacionalPorProduto = calcularCustoOperacionalPorProduto();
    const custoTotal = custoBase + custoSabores + custoBorda + custoOperacionalPorProduto;
    
    // Criar produto montado
    const produtoMontado = {
        id: 'pm' + Date.now(),
        produto_base: produto,
        sabores: saboresSelecionados,
        borda: bordaSelecionada,
        valor_venda: valorFinalVenda,
        custo_total: custoTotal,
        data_criacao: new Date().toLocaleDateString()
    };
    
    produtosMontados.push(produtoMontado);
    console.log("Produto montado salvo:", produtoMontado);
    atualizarTabelaProdutosMontados();
    limparFormularioProduto();
    atualizarResumoProduto(); // Adicionado para garantir que o resumo seja atualizado após salvar
    alert("Produto montado salvo com sucesso!");
}

function limparFormularioProduto() {
    document.getElementById('tipoProduto').value = 'prod001';
    document.getElementById('saboresSelecionados').innerHTML = '';
    document.getElementById('bordaSelecionada').value = '';
    atualizarOpcoesProduto();
}

function atualizarTabelaProdutosMontados() {
    console.log("Atualizando tabela de produtos montados. Dados:", produtosMontados);
    const tbody = document.querySelector("#tabelaProdutosMontados tbody");
    tbody.innerHTML = ";;
    
    produtosMontados.forEach(pm => {
        const saboresTexto = pm.sabores.map(s => {
            const sabor = sabores.find(sb => sb.id === s.sabor_id);
            return sabor ? `${sabor.nome} (${s.proporcao}/${getTotalProporcoesItem(pm.sabores)})` : '';
        }).join(', ');
        
        const bordaTexto = pm.borda ? 
            ingredientes.find(i => i.id === pm.borda)?.nome || 'Borda' : 'Sem borda';
        
        const margem = pm.custo_total > 0 ? 
            ((pm.valor_venda - pm.custo_total) / pm.valor_venda) * 100 : 0;
        
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${pm.produto_base.nome}</td>
            <td>${saboresTexto || 'Sem sabores'}</td>
            <td>${bordaTexto}</td>
            <td>R$ ${pm.custo_total.toFixed(2)}</td>
            <td>R$ ${pm.valor_venda.toFixed(2)}</td>
            <td>${margem.toFixed(1)}%</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="excluirProdutoMontado('${pm.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
    });
}

function getTotalProporcoesItem(sabores) {
    return sabores.reduce((sum, item) => sum + item.proporcao, 0) || 1;
}

function excluirProdutoMontado(id) {
    if (confirm('Tem certeza que deseja excluir este produto montado?')) {
        produtosMontados = produtosMontados.filter(pm => pm.id !== id);
        atualizarTabelaProdutosMontados();
        alert('Produto montado excluído com sucesso!');
    }
}

