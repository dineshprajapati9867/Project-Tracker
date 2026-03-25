import { useTaskContext } from "../store/TaskContext";
import { useState } from "react";

type SortKey = "title" | "priority" | "dueDate";


interface Task {
  id: string;
  title: string;
  status: string;
  priority: string;
  assignee: string;
  dueDate: string;
}


interface Filters {
  status: string[];
  priority: string[];
  assignee: string[];
  from: string;
  to: string;
}

interface PropsI {
  filters: Filters;
}

const ROW_HEIGHT = 70;
const BUFFER = 5;
const CONTAINER_HEIGHT = 500;

export default function ListView({ filters }: PropsI) {
  const { state, dispatch } = useTaskContext();

  const [sortKey, setSortKey] = useState<SortKey>("title");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [scrollTop, setScrollTop] = useState(0);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  
  const filteredTasks: Task[] = state.tasks.filter((task: Task) => {
    if (filters.status.length && !filters.status.includes(task.status)) return false;
    if (filters.priority.length && !filters.priority.includes(task.priority)) return false;
    if (filters.assignee.length && !filters.assignee.includes(task.assignee)) return false;

    if (filters.from && new Date(task.dueDate) < new Date(filters.from)) return false;
    if (filters.to && new Date(task.dueDate) > new Date(filters.to)) return false;

    return true;
  });

 
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    let valA: any = a[sortKey];
    let valB: any = b[sortKey];

    if (sortKey === "priority") {
      const order: any = { critical: 1, high: 2, medium: 3, low: 4 };
      valA = order[a.priority];
      valB = order[b.priority];
    }

    if (sortKey === "dueDate") {
      valA = new Date(a.dueDate).getTime();
      valB = new Date(b.dueDate).getTime();
    }

    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

 
  const total = sortedTasks.length;

  const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - BUFFER);

  const endIndex = Math.min(
    total,
    Math.ceil((scrollTop + CONTAINER_HEIGHT) / ROW_HEIGHT) + BUFFER
  );

  const visibleTasks = sortedTasks.slice(startIndex, endIndex);

  const paddingTop = startIndex * ROW_HEIGHT;

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-100 text-red-700";
      case "high":
        return "bg-orange-100 text-orange-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "low":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-3">
      
      <div className="grid grid-cols-5 bg-gray-50 border  text-sm font-medium text-gray-600">
        
        <div
          onClick={() => handleSort("title")}
          className="p-3 cursor-pointer"
        >
          Title {sortKey === "title" && (sortOrder === "asc" ? "↑" : "↓")}
        </div>

        <div
          onClick={() => handleSort("priority")}
          className="p-3 cursor-pointer"
        >
          Priority {sortKey === "priority" && (sortOrder === "asc" ? "↑" : "↓")}
        </div>

        <div
          onClick={() => handleSort("dueDate")}
          className="p-3 cursor-pointer"
        >
          Due Date {sortKey === "dueDate" && (sortOrder === "asc" ? "↑" : "↓")}
        </div>

        <div className="p-3">Assignee</div>
        <div className="p-3">Status</div>
      </div>

 
      <div
        className="h-[82vh] overflow-y-auto border border-t-0 rounded-b-xl"
        onScroll={handleScroll}
      >
        <div style={{ height: total * ROW_HEIGHT, position: "relative" }}>
          
          <div style={{ height: paddingTop }} />

          {visibleTasks.map((task: Task) => {
            const isOverdue = new Date(task.dueDate) < new Date();

            return (
              <div
                key={task.id}
                style={{ height: ROW_HEIGHT }}
                className="grid grid-cols-5 items-center border-t px-3 hover:bg-blue-50 transition"
              >
               
                <div className="font-medium text-gray-800">
                  {task.title}
                </div>

              
                <div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(
                      task.priority
                    )}`}
                  >
                    {task.priority}
                  </span>
                </div>

                
                <div>
                  <p>{new Date(task.dueDate).toLocaleDateString("en-GB")}</p>
                  {isOverdue && (
                    <p className="text-xs text-red-500 font-medium">
                      Overdue
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">
                    {task.assignee}
                  </div>
                  {task.assignee}
                </div>

             
                <div>
                  <select
                    value={task.status}
                    onChange={(e) =>
                      dispatch({
                        type: "UPDATE_STATUS",
                        payload: {
                          id: task.id,
                          status: e.target.value,
                        },
                      })
                    }
                    className="border rounded px-2 py-1 text-sm"
                  >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="review">Review</option>
                    <option value="done">Done</option>
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}