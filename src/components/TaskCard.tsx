import { Task } from "../types/Tasks";

const priorityColor: Record<string, string> = {
  low: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700",
};

interface Props {
  task: Task;
  onDragStart: () => void;
  onDragEnd: () => void;
}

export default function TaskCard({ task, onDragStart, onDragEnd }: Props) {
  const today = new Date();
  const due = new Date(task.dueDate);

  const isOverdue = due < today;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className="bg-white py-2 px-3 rounded-lg border-none shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-grab active:scale-95"
    >
      <span
        className={`text-[10px] px-2.5 py-0.5 rounded-sm font-medium uppercase ${
          priorityColor[task.priority]
        }`}
      >
        {task.priority}
      </span>

      <p className="font-medium text-sm text-gray-800 pt-1 pb-2">
        {task.title}
      </p>

      <div className="border-b border-gray-200 my-1.5" />

      <div className="flex justify-between items-center">
        <div className="w-6 h-6 rounded-full bg-linear-to-r from-blue-500 to-indigo-500 text-white flex items-center justify-center text-xs font-semibold">
          {task.assignee}
        </div>

        <p
          className={`text-xs ${
            isOverdue ? "text-red-500 font-semibold" : "text-gray-500"
          }`}
        >
          {isOverdue
            ? `Overdue • ${formatDate(due)}`
            : `Due • ${formatDate(due)}`}
        </p>
      </div>
    </div>
  );
}