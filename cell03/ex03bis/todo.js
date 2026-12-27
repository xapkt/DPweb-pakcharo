$(function () {
    const $list = $("#ft_list");
    const COOKIE_NAME = "ft_list_jq";

    function saveCookies() {
        const items = $list.children(".todo-item").map(function () {
            return $(this).text();
        }).get();
        document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(items))}; max-age=31536000; path=/; SameSite=Lax`;
    }

    function loadCookies() {
        const cookies = document.cookie ? document.cookie.split("; ") : [];
        const match = cookies.find((c) => c.startsWith(`${COOKIE_NAME}=`));
        if (!match) return [];
        try {
            const data = JSON.parse(decodeURIComponent(match.split("=").slice(1).join("=")));
            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    }

    function addTodo(text, shouldSave = true) {
        const $item = $("<div>").addClass("todo-item").text(text);
        $item.on("click", function () {
            if (confirm(`Remove "${text}"?`)) {
                $(this).remove();
                saveCookies();
            }
        });
        $list.prepend($item);
        if (shouldSave) saveCookies();
    }

    $("#new-btn").on("click", function () {
        const input = prompt("Enter a new TO DO:");
        if (input === null) return;
        const trimmed = input.trim();
        if (!trimmed) return;
        addTodo(trimmed, true);
    });

    const saved = loadCookies();
    for (let i = saved.length - 1; i >= 0; i--) {
        addTodo(saved[i], false);
    }
});