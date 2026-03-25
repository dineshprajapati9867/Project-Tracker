import { useTaskContext } from "../store/TaskContext";
import { useState } from "react";
import TaskCard from "./TaskCard";


interface Task {
  id: string;
  title: string;
  status: string;
  priority: string;
  assignee: string;
  dueDate: string;
}


interface PropsI {
  filters: {
    status: string[];
    priority: string[];
    assignee: string[];
    from: string;
    to: string;
  };
}

const columns = [
  { key: "todo", title: "To Do" },
  { key: "in-progress", title: "In Progress" },
  { key: "review", title: "In Review" },
  { key: "done", title: "Done" },
] as const;


const columnStyles: Record<string, any> = {
  todo: {
    dot: "bg-purple-500",
    bg: "rounded-xl px-2 py-1 bg-purple-100 text-purple-700",
    text: "bg-purple-100",
    columnBg: "bg-purple-50",
  },
  "in-progress": {
    dot: "bg-amber-500",
    bg: "rounded-xl px-2 py-1 bg-amber-100 text-amber-700",
    text: "text-amber-700",
    columnBg: "bg-amber-50",
  },
  review: {
    dot: "bg-blue-500",
    bg: "rounded-xl px-2 py-1 bg-blue-100 text-blue-700",
    text: "text-blue-700",
    columnBg: "bg-blue-50",
  },
  done: {
    dot: "bg-green-500",
    bg: "rounded-xl px-2 py-1 bg-green-100 text-green-700",
    text: "text-green-700",
    columnBg: "bg-green-50",
  },
};

export default function KanbanBoard({ filters }: PropsI) {
  const { state, dispatch } = useTaskContext();
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [hoverCol, setHoverCol] = useState<string | null>(null);

 
  const filteredTasks = state.tasks.slice(0,20).filter((t: Task) => {
    if (filters.priority.length && !filters.priority.includes(t.priority)) {
      return false;
    }

    if (filters.from && new Date(t.dueDate) < new Date(filters.from)) {
      return false;
    }

    if (filters.to && new Date(t.dueDate) > new Date(filters.to)) {
      return false;
    }

    return true;
  });

  return (
    <div className="grid grid-cols-4 gap-4 h-[80vh]">
      {columns.map((col) => {
        const columnTasks = filteredTasks.filter(
          (t: Task) => t.status === col.key
        );

        return (
          <div
            key={col.key}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (!draggedTask) return;

              dispatch({
                type: "UPDATE_STATUS",
                payload: {
                  id: draggedTask.id,
                  status: col.key,
                },
              });

              setDraggedTask(null);
              setHoverCol(null);
            }}
            onDragEnter={() => setHoverCol(col.key)}
            onDragLeave={() => setHoverCol(null)}
            className={`rounded-lg p-3 flex flex-col transition ${
              columnStyles[col.key].columnBg
            } ${hoverCol === col.key ? "bg-blue-100" : ""}`}
          >
          
            <div className="flex gap-2 items-center mb-3">
              <div
                className={`flex items-center gap-2 ${columnStyles[col.key].bg}`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${columnStyles[col.key].dot}`}
                ></div>

                <h2 className="text-sm font-medium text-gray-700 capitalize">
                  {col.title}
                </h2>
              </div>

              <div
                className={`${columnStyles[col.key].text} px-2.5 py-0.5 rounded-full text-xs`}
              >
                {columnTasks.length}
              </div>
            </div>

            {/* TASKS */}
            <div className="flex-1 overflow-y-auto space-y-2">
              {columnTasks.length === 0 && (
                <div className="text-center text-gray-400 mt-10">
                  No tasks
                </div>
              )}

              {columnTasks.map((task: Task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDragStart={() => setDraggedTask(task)}
                  onDragEnd={() => {
                    setDraggedTask(null);
                    setHoverCol(null);
                  }}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}