import { useEffect, useState } from "react";

// ✅ define filter type
interface Filters {
  status: string[];
  priority: string[];
  assignee: string[];
  from: string;
  to: string;
}

interface PropsI {
  isKanban: boolean;
  onFilterChange: (filters: Filters) => void; 
}

export default function FilterBar({ onFilterChange, isKanban }: PropsI) {
  

  const [filters, setFilters] = useState<Filters>({
    status: [],
    priority: [],
    assignee: [],
    from: "",
    to: "",
  });


  useEffect(() => {
    onFilterChange(filters);

    const params = new URLSearchParams();

    if (filters.status.length) params.set("status", filters.status.join(","));
    if (filters.priority.length) params.set("priority", filters.priority.join(","));
    if (filters.assignee.length) params.set("assignee", filters.assignee.join(","));
    if (filters.from) params.set("from", filters.from);
    if (filters.to) params.set("to", filters.to);

    window.history.replaceState({}, "", "?" + params.toString());
  }, [filters]);


  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    setFilters({
      status: params.get("status")?.split(",") || [],
      priority: params.get("priority")?.split(",") || [],
      assignee: params.get("assignee")?.split(",") || [],
      from: params.get("from") || "",
      to: params.get("to") || "",
    });
  }, []);

 
  const handleChange = (key: keyof Filters, value: string) => {
    setFilters((prev) => {
      const arr = prev[key] as string[];

      return {
        ...prev,
        [key]: arr.includes(value)
          ? arr.filter((v) => v !== value)
          : [...arr, value],
      };
    });
  };

  const clearAll = () => {
    setFilters({
      status: [],
      priority: [],
      assignee: [],
      from: "",
      to: "",
    });
  };

  const isActive =
    filters.status.length ||
    filters.priority.length ||
    filters.assignee.length ||
    filters.from ||
    filters.to;

  const getPriorityStyle = (p: string) => {
    if (p === "critical") return "bg-red-100 text-red-700 border-red-300";
    if (p === "high") return "bg-orange-100 text-orange-700 border-orange-300";
    if (p === "medium") return "bg-yellow-100 text-yellow-700 border-yellow-300";
    return "bg-green-100 text-green-700 border-green-300";
  };

  return (
    <div className="bg-white shadow-sm p-4 mb-4 flex flex-wrap items-center gap-6">
      

      {!isKanban && (
        <div>
          <p className="text-sm mb-1">Status</p>
          <div className="flex gap-2 flex-wrap">
            {["todo", "in-progress", "review", "done"].map((s) => (
              <button
                key={s}
                onClick={() => handleChange("status", s)}
                className={`px-3 py-1 text-xs rounded-full border border-gray-200 ${
                  filters.status.includes(s)
                    ? "bg-blue-100 text-blue-700 border-blue-300"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

 
      <div>
        <p className="text-sm mb-1">Priority</p>
        <div className="flex gap-2 flex-wrap">
          {["low", "medium", "high", "critical"].map((p) => {
            const active = filters.priority.includes(p);

            return (
              <button
                key={p}
                onClick={() => handleChange("priority", p)}
                className={`px-3 py-1 text-xs rounded-full border ${
                  active
                    ? getPriorityStyle(p)
                    : "text-gray-600 hover:bg-gray-100 border-gray-200"
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <div>
          <p className="text-sm mb-1">From</p>
          <input
            type="date"
            value={filters.from}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, from: e.target.value }))
            }
            className="border border-gray-300 rounded-md px-2 py-1 text-xs"
          />
        </div>

        <div>
          <p className="text-sm mb-1">To</p>
          <input
            type="date"
            value={filters.to}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, to: e.target.value }))
            }
            className="border border-gray-300 rounded-md px-2 py-1 text-xs"
          />
        </div>
      </div>


      {isActive && (
        <button
          onClick={clearAll}
          className="ml-2 text-xs text-red-500 hover:underline"
        >
          Clear all
        </button>
      )}
    </div>
  );
}