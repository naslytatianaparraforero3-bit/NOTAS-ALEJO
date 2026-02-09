const addButton = document.getElementById('addButton');
const taskNameInput = document.getElementById('taskName');
const notesList = document.getElementById('notesList');
const errorMessage = document.getElementById('errorMessage');

function addNote() {
  const text = taskNameInput.value.trim();

  if (text === '') {
    errorMessage.classList.remove('hidden');
    return;
  }

  errorMessage.classList.add('hidden');


  const note = document.createElement('div');
  note.classList.add('note');

  const noteText = document.createElement('span');
  noteText.classList.add('note-text');
  noteText.textContent = text;


  const importantBtn = document.createElement('button');
  importantBtn.textContent = '⭐';
  importantBtn.classList.add('important-btn');

  importantBtn.addEventListener('click', () => {
    note.classList.toggle('importante');

    if (note.classList.contains('importante')) {
      notesList.prepend(note);
    }
  });

  // Botón eliminar
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '✕';
  deleteBtn.classList.add('delete-btn');

  deleteBtn.addEventListener('click', () => {
    note.remove();
  });

  note.appendChild(importantBtn);
  note.appendChild(noteText);
  note.appendChild(deleteBtn);

  notesList.appendChild(note);

  taskNameInput.value = '';
  taskNameInput.focus();
}

addButton.addEventListener('click', addNote);

taskNameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addNote();
  }
});