let valorCarro = parseFloat(prompt("digite o valor do veiculo: R$"));

if (isNaN(valorCarro) || valorCarro <= 0) {
    alert("Valor invalido!");
} else {


    // menu de opcao 
    let opcao = prompt(
        "Escolha a forma de pagamento: \n" +
        "1 a vista no PIX (15% de desconto)\n" +
        "2 - Cartão de Credito (até 24x - 5% de juros)\n" +
        "3 - Finaciamento (até 48x - 20% de juros)"
    );

    let valorFinal = 0;
    let parcelas = 1;

    switch (opcao) {
        case `1`:
            // PIX com desconto
            valorFinal = valorCarro * 0.85;
            alert("=== PAGAMENTO PIX ===\n" +
                    `valor final: R$ ${valorFinal.toFixed(2)}`);
            break;

        case `2`:
            // Cartao com juros
            parcelas = parseInt(prompt("digite o número de parcelas(máx. 24):"));
            
            if (parcelas > 0 && parcelas <= 24) {
                valorFinal = valorCarro * 1.05;
                let valorParcela = valorFinal / parcelas;
                
                alert("=== CARTÃO DE CREDITO ===\n" +
                        `valor final: R$ ${valorFinal.toFixed(2)}\n` +
                        `Parcelado em ${parcelas}x de R$ ${valorParcela.toFixed(2)}`);
            } else {
                alert("número de parcelas invalida!");
            }
            break;

        case `3`:
            // financiamento com juros
            parcelas = parseInt(prompt("digite o número de parcelas (máx. 48):"));

            if (parcelas > 0 && parcelas <= 48){
                valorFinal = valorCarro * 1.20;
                let valorParcela = valorFinal / parcelas;

                alert("=== FINANCIAMENTO ===\n" +
                        `Valor Final: R${valorFinal.toFixed(2)}\n` +
                        `parcelado em ${parcelas}x de R$ ${valorParcela.toFixed(2)}`);
            } else {
                alert("Número de parcelas inválida!");
            }
            break;

            default:
                alert("Opção invalida!");
                break;
        }
        }