// Espera o DOM carregar
document.addEventListener('DOMContentLoaded', function() {

    const form = document.getElementById('divida-form');
    
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o recarregamento da página

        // --- 1. ENTRADA DE DADOS (Domínio Dívida) ---
        const valorDivida = parseFloat(document.getElementById('valor-divida').value);
        const diasAtraso = parseInt(document.getElementById('dias-atraso').value);

        // Validação básica
        if (isNaN(valorDivida) || isNaN(diasAtraso) || valorDivida <= 0 || diasAtraso < 0) {
            document.getElementById('resultado').innerHTML = 
                '<p style="color: red;">Por favor, insira valores válidos.</p>';
            return;
        }

        // --- 2. PROCESSAMENTO (Domínio Juros) ---

        let taxaJuros; // A taxa em % (5 ou 10)
        let valorJuros; // O valor em R$ da multa
        let valorTotal; // O valor final

        
        if (diasAtraso > 15) {
            // Juros 10%
            taxaJuros = 10;
        } else {
            // Juros 5% (para 15 dias ou menos)
            taxaJuros = 5;
        }
        
        // Calcula o valor dos juros (multa)
        valorJuros = valorDivida * (taxaJuros / 100);
        
        // Calcula o valor total
        valorTotal = valorDivida + valorJuros;

        // --- 3. SAÍDA DE DADOS ---
        const resultadoDiv = document.getElementById('resultado');
        
        
        
        resultadoDiv.innerHTML = `
            <p><strong>Valor Original:</strong> R$ ${valorDivida.toFixed(2)}</p>
            <p><strong>Dias em Atraso:</strong> ${diasAtraso}</p>
            <p><strong>Taxa de Juros:</strong> ${taxaJuros}%</p>
            <p><strong>Valor Total:</strong> R$ ${valorTotal.toFixed(2)}</p>
        `;
    });
});