export type Status = "todo" | "in-progress" | "review" | "done";

export interface Task {
  id: string;
  title: string;
  status: string;
  assignee: string;
  priority: string;
   dueDate: string;
}