const listEl = document.getElementById("ft_list");
const newBtn = document.getElementById("new-btn");
const COOKIE_NAME = "ft_list";

function saveTodosToCookie() {
    const items = Array.from(listEl.children).map((el) => el.textContent);
    const encoded = encodeURIComponent(JSON.stringify(items));
    document.cookie = `${COOKIE_NAME}=${encoded}; max-age=31536000; path=/; SameSite=Lax`;
}

function loadTodosFromCookie() {
    const cookies = document.cookie ? document.cookie.split("; ") : [];
    const target = cookies.find((row) => row.startsWith(`${COOKIE_NAME}=`));
    if (!target) {
        return [];
    }
    try {
        const raw = decodeURIComponent(target.split("=").slice(1).join("="));
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function createTodoElement(text, save = true) {
    const item = document.createElement("div");
    item.className = "todo-item";
    item.textContent = text;

    item.addEventListener("click", () => {
        if (confirm(`Remove "${text}"?`)) {
            item.remove();
            saveTodosToCookie();
        }
    });

    listEl.prepend(item);
    if (save) {
        saveTodosToCookie();
    }
}

newBtn.addEventListener("click", () => {
    const input = prompt("Enter a new TO DO:");
    if (input === null) {
        return;
    }
    const trimmed = input.trim();
    if (trimmed === "") {
        return;
    }
    createTodoElement(trimmed, true);
});

// โหลดตามลำดับเดิมเพื่อให้รายการล่าสุดอยู่บนสุดเหมือนเดิม
const savedTodos = loadTodosFromCookie();
for (let i = savedTodos.length - 1; i >= 0; i--) {
    createTodoElement(savedTodos[i], false);
}