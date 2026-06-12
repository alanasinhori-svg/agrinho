// --- LÓGICA DO JOGUINHO ECO-FAZENDEIRO ---
function jogarEco(opcao) {
    const painelResultado = document.getElementById('resultado-jogo');
    const textoResultado = document.getElementById('texto-resultado');
    
    painelResultado.classList.remove('escondido');
    painelResultado.classList.remove('resposta-correta', 'resposta-errada');

    if (opcao === 1) {
        painelResultado.classList.add('resposta-errada');
        textoResultado.innerHTML = "❌ Errado! O pesticida químico mata a praga, mas polui a terra, a água e pode fazer mal à saúde. Tente outra alternativa!";
    } else if (opcao === 2) {
        painelResultado.classList.add('resposta-correta');
        textoResultado.innerHTML = "🎉 Parabéns, você acertou! As joaninhas controlam a praga naturalmente (controle biológico) sem agredir o ecossistema. Você ganhou 100 pontos de Eco-Fazendeiro! 👩‍🌾👨‍🌾";
    } else if (opcao === 3) {
        painelResultado.classList.add('resposta-errada');
        textoResultado.innerHTML = "⚠️ Quase lá... Se você não fizer nada, os pulgões vão destruir toda a plantação de tomates. Precisamos agir de forma inteligente!";
    }
}

// --- LÓGICA DO JOGUINHO MATEMÁTICA DA NATUREZA ---
function verificarMatematica(respostaEscolhida) {
    const painelMat = document.getElementById('resultado-matematica');
    const textoMat = document.getElementById('texto-matematica');
    
    painelMat.classList.remove('escondido');
    painelMat.classList.remove('resposta-correta', 'resposta-errada');

    // Resolução: 
    // 3 Árvores (🌳) = 15, logo cada Árvore = 5.
    // 1 Árvore (5) + 2 Plantas (🌾) = 11, logo as duas plantas somam 6 (cada planta = 3).
    // Pergunta: 🌳 (5) + 🌾 (3) = 8.
    const respostaCorreta = 8;

    if (respostaEscolhida === respostaCorreta) {
        painelMat.classList.add('resposta-correta');
        textoMat.innerHTML = "🎉 <strong>Acertou em cheio!</strong> Se 3 árvores valem 15, cada uma vale 5. Se árvore(5) + 2 plantas = 11, cada planta vale 3. Logo, 5 + 3 = 8! Você calculou o reflorestamento perfeitamente! 📐🌳";
    } else {
        painelMat.classList.add('resposta-errada');
        textoMat.innerHTML = "❌ Hum, não foi bem esse o valor. Vamos tentar de novo? Dica: Descubra o valor de apenas uma árvore (🌳) primeiro!";
    }
}