import { createContext, useReducer, useContext, ReactNode } from "react";
import { Task } from "../types/Tasks";
import { generateTasks } from "../data/generateTasks";

type State = {
  tasks: Task[];
};

type Action =
  | { type: "UPDATE_STATUS"; payload: { id: string; status: Task["status"] } };

const initialState: State = {
  tasks: generateTasks(500),
};

const TaskContext = createContext<any>(null);

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "UPDATE_STATUS":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id
            ? { ...t, status: action.payload.status }
            : t
        ),
      };
    default:
      return state;
  }
}

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => useContext(TaskContext);