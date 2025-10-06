let tareas = [
{ id: 1, texto: 'Estudiar JavaScript', completa: false },
{ id: 2, texto: 'Hacer ejercicio', completa: true },
{ id: 3, texto: 'Leer un libro', completa: false }
];


const lista = document.getElementById('todoList');
const total = document.getElementById('totalCount');
const hechas = document.getElementById('doneCount');
const input = document.getElementById('taskInput');


function render() {
lista.innerHTML = '';
tareas.forEach(t => {
const li = document.createElement('li');
li.textContent = t.texto;
if (t.completa) li.classList.add('completed');


const btnHecho = document.createElement('button');
btnHecho.textContent = '✓';
btnHecho.onclick = () => {
t.completa = !t.completa;
render();
};


const btnBorrar = document.createElement('button');
btnBorrar.textContent = '🗑️';
btnBorrar.onclick = () => {
tareas = tareas.filter(x => x.id !== t.id);
render();
};


li.append(btnHecho, btnBorrar);
lista.appendChild(li);
});


total.textContent = tareas.length;
hechas.textContent = tareas.filter(t => t.completa).length;
}


function agregar() {
const texto = input.value.trim();
if (!texto) return;
tareas.push({ id: Date.now(), texto, completa: false });
input.value = '';
render();
}


document.getElementById('addBtn').onclick = agregar;
render();