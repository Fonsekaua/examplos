document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => {
        let total = 0;

        document.querySelectorAll('input').forEach(inputAtual => {
            const quantidade = Number(inputAtual.value);
            const preco = Number(inputAtual.dataset.preco);

            total += quantidade * preco;
        });

        document.querySelector('h3').textContent = `Total: R$ ${total}`;
    });
});