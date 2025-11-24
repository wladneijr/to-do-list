/*
1. Lista de Tarefas (To-Do List)

Crie uma página onde o usuário possa:

Digitar uma tarefa em um input,

Adicionar essa tarefa a uma lista ao clicar em um botão,

Remover uma tarefa da lista ao clicar nela.

👉 Usa: variáveis, arrays, loops, funções, eventos (onclick).*/

let input = document.getElementById("txtinput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

// evento de clique no botão
addBtn.addEventListener("click", adicionar);

// também permitir Enter no teclado
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    adicionar();
  }
});

function adicionar() {
  let texto = input.value.trim(); // tira espaços extras

  if (texto === "") {
    alert("Digite algo por favor.");
    return;
  }

  // cria o card da tarefa
  let taskCard = document.createElement("div");
  taskCard.className = "task-card";

  // texto da tarefa
  let span = document.createElement("span");
  span.textContent = texto;

  // botão de deletar
  let deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.innerHTML = "🗑️";

  // ação de deletar
  deleteBtn.addEventListener("click", function () {
    taskList.removeChild(taskCard);
  });

  // marcar como concluída ao clicar no texto
  span.addEventListener("click", function () {
    taskCard.classList.toggle("completed");
  });

  // monta o card
  taskCard.appendChild(span);
  taskCard.appendChild(deleteBtn);

  // adiciona à lista
  taskList.appendChild(taskCard);

  // limpa o input
  input.value = "";
  input.focus();
}



    

    
    




