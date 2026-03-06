const display = document.getElementById('display');
    const botoes = document.querySelectorAll('button');

    let expressao = '';

    botoes.forEach(botao =>{
        botao.addEventListener('click',()=> {
            const valor = botao.textContent;

            if (valor === 'C') {
                expressao = '';
                display.textContent = '0';
                return;
            }

            if (valor === '=') {
                try {
                    expressao = eval(expressao).toString();
                    display.textContent = expressao;
                } catch {
                    display.textContent = 'Erro';
                    expressao = '';
                }
                return;
            }

            expressao += valor;
            display.textContent = expressao;
        })
    })