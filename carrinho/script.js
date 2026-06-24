const produtos = [
    { nome: "Teclado Gamer", preco: 100 },
    { nome: "Mouse Gamer", preco: 80 },
    { nome: "Headset Gamer", preco: 150 },
    { nome: 'Monitor 24"', preco: 900 },
    { nome: "Mousepad Grande", preco: 50 }
];

const ul = document.createElement('ul');
const h3 = document.createElement('h3');

h3.textContent = 'Total: 00'
produtos.forEach(produto => {
    const li = document.createElement('li');

    const p = document.createElement('p');
    p.textContent = `${produto.nome} (R$ ${produto.preco})`;

    const input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.value = '0';
    input.dataset.preco = produto.preco;

     input.addEventListener('input', () => {
        let total = 0;

        document.querySelectorAll('input').forEach(inputAtual => {
            const quantidade = Number(inputAtual.value);
            const preco = Number(inputAtual.dataset.preco);

            total += quantidade * preco;
            console.log(total)
        });

        h3.textContent = `Total: R$ ${total}`;
    });

    li.appendChild(p);
    li.appendChild(input);

    ul.appendChild(li);
});

document.querySelector('section').append(ul,h3);
