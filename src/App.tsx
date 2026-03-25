import { useState } from "react";
import FilterBar from "./components/FilterBar";
import KanbanBoard from "./components/KanbanBoard";
import ListView from "./components/ListView";
interface FiltersI {
  status: string[];
  priority: string[];
  assignee: string[];
  from: string;
  to: string;
}
function App() {
  const [filters, setFilters] = useState<FiltersI>({
    status: [],
    priority: [],
    assignee: [],
    from: "",
    to: "",
  });
  const [isKanban, setIsKanban] = useState(true);

  return (
    <>
      <div className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 bg-linear-to-r from-[#1e293b] to-[#0f172a] text-white shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-lg">
            P
          </div>
          <h1 className="text-lg font-semibold tracking-wide">
            Project Tracker
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={() => setIsKanban(true)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition ${
              isKanban
                ? "bg-blue-500 text-white shadow"
                : "text-gray-300 hover:text-white"
            }`}
          >
            📋 Kanban
          </button>

          <button
            onClick={() => setIsKanban(false)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition ${
              !isKanban
                ? "bg-blue-500 text-white shadow"
                : "text-gray-300 hover:text-white"
            }`}
          >
            📑 List View
          </button>
        </div>
      </div>
      <FilterBar isKanban={isKanban} onFilterChange={setFilters} />

      {isKanban && <KanbanBoard filters={filters} />}
      {!isKanban && <ListView filters={filters} />}
    </>
  );
}

export default App;
