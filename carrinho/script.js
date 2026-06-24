
const valores = {
    produto01: 0,
    produto02: 0,
    produto03: 0,
    produto04: 0,
    produto05: 0
}
document.querySelectorAll('li').forEach((li, index) => {
    const input = li.querySelector('input')
    input.id = index
    const id = input.id
    input.addEventListener('change', () => {
        let total = 0
        const valor = input.value
        switch (Number(id)) {
            case 0:
                valores.produto01 = 100 * valor;
                break;
            case 1:
                valores.produto02 = 80 * valor;
                break;
            case 2:
                valores.produto03 = 150 * valor;
                break;
            case 3:
                valores.produto04 = 900 * valor;
                break;
            case 4:
                valores.produto05 = 50 * valor;
                break;


            default:
                break;


        }
        total += (valores.produto01 + valores.produto02 + valores.produto03 + valores.produto04 + valores.produto05)
        document.querySelector('h3').textContent = `Total: ${total}`
    })

})