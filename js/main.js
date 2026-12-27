function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
        if (!Array.isArray(saved)) return [];
        return saved.filter(task =>
            task && task.id != null && typeof task.title === "string" && typeof task.done === "boolean"
        );
    } catch {
        return [];
    }
}

const tasks = loadTasks();
const list = document.querySelector("#list");
const search = document.querySelector("#search");
const add = document.querySelector("#add");
const modal = document.querySelector("#modal");
const field = document.querySelector("#name");
const theme = document.querySelector("#theme");
let editing = null;

function draw() {
    list.replaceChildren();
    const visible = tasks.filter(task => task.title.toLowerCase().includes(search.value.toLowerCase()));
    visible.sort((a, b) => a.done - b.done);

    visible.forEach((task, index) => {
        const row = document.querySelector("#item").content.firstElementChild.cloneNode(true);
        const box = row.querySelector("input");
        const label = row.querySelector("label");
        const edit = row.querySelector("[data-edit]");
        const remove = row.querySelector("[data-delete]");

        box.id = "task-" + task.id;
        box.checked = task.done;
        label.htmlFor = box.id;
        label.textContent = task.title;
        label.dataset.done = task.done;
        edit.setAttribute("aria-label", "Изменить задачу " + task.title);
        remove.setAttribute("aria-label", "Удалить задачу " + task.title);

        box.onchange = () => {
            task.done = box.checked;
            save();
            document.getElementById(box.id).focus();
        };
        edit.onclick = () => openForm(task);
        remove.onclick = () => {
            tasks.splice(tasks.indexOf(task), 1);
            save();
            const next = list.children[index] || list.lastElementChild;
            if (next) next.querySelector("input").focus();
            else add.focus();
        };
        list.append(row);
    });
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    draw();
}

function openForm(task) {
    editing = task;
    document.querySelector("#heading").textContent = task ? "Изменить задачу" : "Новая задача";
    field.value = task ? task.title : "";
    modal.showModal();
    field.focus();
}

add.onclick = () => openForm(null);
document.querySelector("#cancel").onclick = () => modal.close();
document.querySelector("#form").onsubmit = event => {
    event.preventDefault();
    const title = field.value.trim();
    if (editing) editing.title = title;
    else tasks.push({ id: Date.now(), title, done: false });
    modal.close();
    save();
    const box = editing && document.getElementById("task-" + editing.id);
    if (box) box.parentElement.querySelector("[data-edit]").focus();
    else add.focus();
};

search.oninput = draw;
draw();

function setTheme(value) {
    document.documentElement.dataset.theme = value;
    theme.textContent = value === "dark" ? "Светлая тема" : "Тёмная тема";
    localStorage.setItem("theme", value);
}

theme.onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
setTheme(localStorage.getItem("theme") || "light");
