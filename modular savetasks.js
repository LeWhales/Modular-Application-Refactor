export function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");

        return Array.isArray(saved)
            ? saved.filter(
                task =>
                    task &&
                    typeof task.id === "string" &&
                    typeof task.text === "string" &&
                    typeof task.completed === "boolean"
            )
            : [];
    } catch {
        return [];
    }
}