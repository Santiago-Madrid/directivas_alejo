"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getTaskProgressOrPending(tasks) {
    return tasks.filter((task) => task.status !== "finalizada");
}
