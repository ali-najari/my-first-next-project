export interface ITask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

export interface TaskState {
  tasks: ITask[];
}

export type Action =
  | { type: "addTask"; payload: ITask }
  | { type: "deleteTask"; id: string }
  | { type: "toggleTask"; id: string }
  | { type: "editTask"; title: string; id: string; description: string };
