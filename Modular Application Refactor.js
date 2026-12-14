// this is the proper assignment
let tasks = loadTasks();

import { render } from "./modular render"
import { loadTasks } from "./modular savetasks";
import { saveTasks } from "./modular Storage";
import { createTaskElements } from "./modular create tasks";

// complete/remove task

createTaskElements();

form.addEventListener("submit", event => {
    event.preventDefault();

    const taskText = input.value.trim();

    if (!taskText) {
        input.focus();
        return;
    }

    tasks.push({
        id: crypto.randomUUID(),
        text: taskText,
        completed: false
    });

    saveTasks();
    render();

    input.value = "";
    input.focus();
});


render();
