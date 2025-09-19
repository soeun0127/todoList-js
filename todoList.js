const todoInput = document.getElementById('todo-input');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');
const doneList = document.getElementById('done-list');

function addTask() {
    const taskText = todoInput.value.trim();
    if (taskText === '') {
        return;
    }

    const li = document.createElement('li');

    li.innerHTML = `<span>${taskText}</span><button class="complete-btn">완료</button>`;
    todoList.appendChild(li);

    const completeButton = li.querySelector('.complete-btn');
    completeButton.addEventListener('click', () => {
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '삭제';
        deleteButton.classList.add('delete-btn');
        
        li.classList.add('completed');
        li.appendChild(deleteButton);
        doneList.appendChild(li); 
        completeButton.remove();

        deleteButton.addEventListener('click', () => {
            li.remove(); 
        });
    });

    todoInput.value = '';
}

addButton.addEventListener('click', addTask);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});