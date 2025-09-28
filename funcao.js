// Seleciona o campo de input onde o usuário digita o novo item.
const itemInput = document.querySelector('.add-item');
// Seleciona o botão "Adicionar Item".
const addItemButton = document.querySelector('.adicionado');
// Seleciona a lista <ul> onde os novos itens serão inseridos.
const shoppingList = document.querySelector('.shopping-list');


function criarNovoItem() {
    //trim = ele remove os espaços em branco do começo e do final da string.
    const itemText = itemInput.value.trim();

    if (itemText == "") {
        alert("Por favor, digite um item para adicionar à lista.");
        return;
    }

    // Criei um elemento <li> em memória. Ele ainda não está na tela.
    const newItem = document.createElement('li');

    //Adiciona a classe CSS 'list-item' ao novo <li> para que ele receba a mesma estilização dos outros itens
    newItem.className = 'list-item';

    newItem.innerHTML = `
        <div class="item-details">
            <input type="checkbox" name="item">
            <label>${itemText}</label>
        </div>
        <button class="delete-button">
            <img src="assets/lixeira.svg" alt="ícone de Excluir">
        </button>
    `;

    // Agora, pega a lista <ul> (shoppingList) e adiciona o novo <li>, (newItem) como seu último filho. Agora o item aparece na tela.
    shoppingList.appendChild(newItem);

    // Limpa o campo de input para que o usuário possa digitar o próximo item.
    itemInput.value = '';
}

// Quando o usuário clicar no botão "Adicionar Item", chama a função criarNovoItem()
addItemButton.addEventListener('click', criarNovoItem);

shoppingList.addEventListener('click', function(event) {
    // Pega exatamente o elemento que foi clicado dentro da lista
    const clickedElement = event.target;

    // O método .closest() sobe na hierarquia do HTML a partir do que foi clicado e procura pelo primeiro elemento que corresponda ao seletor '.delete-button'
    const deleteButton = clickedElement.closest('.delete-button');

    // Se o clique foi no botão ele encontra o <li class="list-item"> que contém o botão. Depois manda um .remove() nesse <li>.
    if (deleteButton) {
        const itemToRemove = deleteButton.closest('.list-item');
        itemToRemove.remove();
    }

    // Se o clique foi em um checkbox, marca ou desmarca o item como concluído
    if (clickedElement.type === 'checkbox') {
        // Encontra o <li> pai do checkbox.
        const item = clickedElement.closest('.list-item');
        // Alterna a classe 'completed': adiciona se não tiver, remove se já tiver
        item.classList.toggle('completed');
    }
});