// Seleciona o campo de pesquisa do HTML
const inputFiltro = document.querySelector('input');

// Cria uma lista (<ul>) dinamicamente pelo JavaScript
const ul = document.createElement('ul');

// Seleciona a section onde a lista será inserida
const section = document.querySelector("section");

// Array contendo todas as tecnologias disponíveis
const tecnologias = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "Prisma ORM",
    "Docker"
];

// Percorre o array e cria um <li> para cada tecnologia
tecnologias.forEach(tecnologia => {
    const li = document.createElement('li');
    li.textContent = tecnologia;
    ul.appendChild(li);
});

// Escuta o evento de digitação no input
inputFiltro.addEventListener('input', () => {

    // Limpa a lista atual para evitar duplicações
    ul.innerHTML = '';

    // Obtém o valor digitado e converte para minúsculas
    const inputValor = inputFiltro.value.toLowerCase();

    // Filtra apenas as tecnologias que contêm o texto digitado
    const listaFiltrada = tecnologias.filter(tec =>
        tec.toLowerCase().includes(inputValor)
    );

    // Cria novamente os itens da lista com base nos resultados filtrados
    listaFiltrada.forEach(tecnologia => {
        const li = document.createElement('li');
        li.textContent = tecnologia;
        ul.appendChild(li);
    });
});

// Adiciona a lista criada dinamicamente dentro da section
section.append(ul);