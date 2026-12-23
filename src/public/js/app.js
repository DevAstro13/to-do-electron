// TO-DO LIST LOGIC
// Add tasks, remove tasks, and save them so they are still there next time.

// This array is the "notebook" that keeps all the tasks in memory
let todasTarefas = []

// Runs when the user clicks "+" (or presses Enter)
function add(){
    // Get the text that the user typed in the input box
    let input = document.getElementById('box').value

    // If the box is empty, warn the user and stop the function
    if(input == ''){
        alert('Voce precisa escrever na lista!!!')
        return
    }

    todasTarefas.push(input)  // add the new task to the end of the array
    criarElemento()           // redraw the list on the screen
    salvarTarefas(input)      // save the list (the parameter is not used inside the function)
    //carregarItens()         // (disabled) reload the list from storage
}

// Saves the whole list in localStorage (a small storage inside the app)
function salvarTarefas(tarefas){
    // localStorage only saves text, so JSON.stringify turns the array into text
    localStorage.setItem("Tarefas", JSON.stringify(todasTarefas))
}

// Loads the saved list (runs when the app opens)
function carregarItens(indice){
    // Get the saved text (or null if nothing was saved yet)
    let salvarItem = localStorage.getItem('Tarefas')
    if(salvarItem){
        // JSON.parse turns the text back into an array
        todasTarefas = JSON.parse(salvarItem)
    }
    criarElemento()  // draw the loaded tasks on the screen
}

// Removes one task, using its position (index) in the array
function remover(indice){
    todasTarefas.splice(indice,1)  // splice(position, how many) removes 1 item at that position
    salvarTarefas(indice)          // save the new list
    criarElemento()                // redraw the list
    //let listaRemove = document.querySelector('.list-item')
    //listaRemove.remove()
}

// Draws the whole list on the screen, one item per task
function criarElemento(){
    // Find the <ul> and clear it, so we don't draw the same tasks twice
    let conteinerItens = document.getElementById('list')
    conteinerItens.innerHTML = ''

    // For each task: "item" is the text and "indice" is its position (0, 1, 2...)
    todasTarefas.forEach(function (item,indice){

        // Create a <div> to hold the task and give it the "list-item" style
        let lista = document.createElement('div')
        lista.classList.add('list-item')
        lista.innerHTML = `<li>${item}</li>`   // put the task text inside an <li>

        // Create the delete button with the trash icon classes
        let btnRemover = document.createElement('button')
        btnRemover.classList.add('x', 'fa-solid','fa-trash')
        // When clicked: remove this task by its position
        btnRemover.onclick = function(){
            remover(indice)
            lista.remove()  // (the list was already redrawn by remover, so this is just extra safety)
        }

        // Put the item and its button inside the list
        conteinerItens.appendChild(lista)
        lista.appendChild(btnRemover)
    })
    //add(input)
}

// When the window finishes loading, bring back the saved tasks
window.addEventListener('load', carregarItens)

// NOTE: despite the name, this variable holds the INPUT box (#box), not the button
let btnEnviar = document.querySelector("#box");
// Listen to the keyboard while the user types in the box
btnEnviar.addEventListener("keypress", (e) => {
    if (e.key === 'Enter') {
        add(); // Calls the main add function, same as clicking "+"
    }
});