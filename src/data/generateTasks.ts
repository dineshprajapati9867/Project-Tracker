import type { Task } from "../types/Tasks"; 

const statuses = ["todo", "in-progress", "review", "done"];
const users = ["DP", "AK", "RS", "MK"];
const priorities = ["low", "medium", "high", "critical"];

const titles = [
  "Fix login bug",
  "Design UI",
  "Add drag feature",
  "Improve performance",
  "Update dashboard",
  "Write tests",
];

export const generateTasks = (count: number): Task[] => {
  const tasks: Task[] = [];

  for (let i = 0; i < count; i++) {
    const randomDays = Math.floor(Math.random() * 10 - 5);

    tasks.push({
      id: "task-" + i,
      title: titles[Math.floor(Math.random() * titles.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      assignee: users[Math.floor(Math.random() * users.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      dueDate: new Date(
        Date.now() + randomDays * 24 * 60 * 60 * 1000
      ).toISOString(),
    });
  }

  return tasks;
};