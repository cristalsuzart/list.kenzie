const tasks = [
  {title: "Comprar comida para o gato", type: "Urgente"},
  {title: "Consertar Computador", type: "Importante"},
  {title: "Beber água", type: "Normal"},
  {title: "Enviar relatório trimestral", type: "Importante"},
  {title: "Fazer exercícios físicos", type: "Normal"},
  {title: "Agendar consulta médica", type: "Urgente"},
  {title: "Ler pelo menos um capítulo de um livro", type: "Normal"},
  {title: "Limpar a despensa", type: "Importante"},
  {title: "Pagar a conta de energia", type: "Urgente"},
  {title: "Assistir a um documentário interessante", type: "Normal"},
];

const taskList = document.querySelector(".tasks__list");
const taskForm = document.querySelector(".form__container");
const titleInput = document.querySelector("#input_title");
const prioritySelect = document.querySelector(".form__input--priority");
const searchInput = document.querySelector(".header__input--search");

const typeToClass = {
  urgente: "span-urgent",
  importante: "span-important",
  normal: "span-normal",
};

function createTaskElement(title, type) {
  const li = document.createElement("li");
  li.className = "task__item";

  const infoContainer = document.createElement("div");
  infoContainer.className = "task-info__container";

  const typeSpan = document.createElement("span");
  typeSpan.className = `task-type ${typeToClass[type.toLowerCase()]}`;

  const titleParagraph = document.createElement("p");
  titleParagraph.textContent = title;

  infoContainer.append(typeSpan, titleParagraph);

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "task__button--remove-task";
  removeButton.addEventListener("click", () => li.remove());

  li.append(infoContainer, removeButton);
  return li;
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    taskList.appendChild(createTaskElement(task.title, task.type));
  });
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const type = prioritySelect.value;

  if (!title || !type) {
    return;
  }

  taskList.appendChild(createTaskElement(title, type));

  taskForm.reset();
  titleInput.focus();
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();

  [...taskList.children].forEach((item) => {
    const title = item.querySelector("p").textContent.toLowerCase();
    item.style.display = title.includes(query) ? "" : "none";
  });
});

renderTasks();
