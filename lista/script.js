const inputFiltro = document.querySelector('input');

inputFiltro.addEventListener('input',()=> {
    const inputValue = inputFiltro.value.toLowerCase()
    document.querySelectorAll('li').forEach(li => {
        const content = li.textContent.toLowerCase();
        if(content.includes(inputValue)){
            li.style.display = ''
        }else{
            li.style.display = 'none'
        }
    })
})