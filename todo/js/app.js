let todos = [];
let nextId = 1;

const input = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const totalCount = document.getElementById('totalCount');
const doneCount = document.getElementById('doneCount');

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  todos.push({ id: nextId++, text: trimmed, done: false });
  input.value = '';
  render();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) todo.done = !todo.done;
  render();
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  render();
}

function render() {
  totalCount.textContent = todos.length;
  doneCount.textContent = todos.filter(t => t.done).length;

  todoList.innerHTML = todos.map(todo => `
    <li class="flex items-center gap-3 p-3 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors group"
        data-id="${todo.id}">
      <button class="toggle-btn flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
                     ${todo.done ? 'bg-blue-500 border-blue-500' : 'border-slate-400 hover:border-blue-400'}">
        ${todo.done ? '<svg class="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>' : ''}
      </button>
      <span class="flex-1 text-sm leading-relaxed ${todo.done ? 'line-through text-slate-500' : 'text-slate-100'}">
        ${escapeHtml(todo.text)}
      </span>
      <button class="delete-btn opacity-0 group-hover:opacity-100 flex-shrink-0 w-6 h-6 rounded flex items-center justify-center
                     text-slate-400 hover:text-red-400 hover:bg-slate-500 transition-all">
        <svg class="w-4 h-4 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </li>
  `).join('');
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

addBtn.addEventListener('click', () => addTodo(input.value));
input.addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(input.value); });

todoList.addEventListener('click', e => {
  const li = e.target.closest('li[data-id]');
  if (!li) return;
  const id = Number(li.dataset.id);
  if (e.target.closest('.delete-btn')) {
    deleteTodo(id);
  } else if (e.target.closest('.toggle-btn')) {
    toggleTodo(id);
  }
});

render();
