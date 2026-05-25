import { useEffect, useState } from "react";
import {
  onValue,
  push,
  ref,
  remove,
  set,
  update,
} from "firebase/database";
import { realtimeDataBase } from "../firebase/firebase";
import type { TaskType } from "./AllTasks";

type UserRecord = {
  uid: string;
  email: string;
};

function TaskAdmin() {
  const [tasks, setTasks]=useState<TaskType[]>([]);
  const [users, setUsers]=useState<UserRecord[]>([]);

  const [title,setTitle]=useState("")
  const [description,setDescription]=useState("")
  const [userId,setUserId]=useState("")
  const [status,setStatus]=useState("todo")

  const [editingTask,setEditingTask]=useState<TaskType | null>(null);

  useEffect(() => {
    const tasksRef = ref(realtimeDataBase, "tasks")
    const unsubscribe = onValue(tasksRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) { setTasks([]); return; }
      const loadedTasks: TaskType[] = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));
      setTasks(loadedTasks);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const usersRef = ref(realtimeDataBase, "users");
    const unsubscribe = onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (!data){ 
        setUsers([]);
        return; 
      }
      const list = Object.keys(data).map((key) => ({
        uid: key,
        email: data[key].email ?? key,
      }));
      setUsers(list);
    });
    return () => unsubscribe();
  }, []);

  const addTask = async () => {
    if (!title || !description || !userId) return;
    const tasksRef = ref(realtimeDataBase, "tasks");
    const newTaskRef = push(tasksRef);

    const selectedUser = users.find((u) => u.uid === userId);
    
    await set(newTaskRef, {
      title,
      description,
      userId,
      email: selectedUser?.email ?? "",
      status,
    });
    clearForm();
  };

  const deleteTask=async(id:string)=>{
    await remove(ref(realtimeDataBase, `tasks/${id}`));
  }

  const startEdit = (task: TaskType) => {
  
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setUserId(task.userId);
    setStatus(task.status);
  
  }

  const updateTask = async () => {
    if (!editingTask) return;
  
    const selectedUser=users.find((u)=>u.uid===userId)
    await update(ref(realtimeDataBase, `tasks/${editingTask.id}`),{
      title,
      description,
      userId,
      email: selectedUser?.email ?? "",
      status,
    })


    setEditingTask(null);
    clearForm();
  }

  const clearForm=()=>{
    setTitle("");
    setDescription("");
    setUserId("");
    setStatus("todo");
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Task Admin Panel</h1>

      <div className="bg-white shadow-md rounded-xl p-5 mb-8">
        <div className="grid gap-4">
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-3 rounded-lg"
          />
          <textarea
            placeholder="Task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <select
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="border p-3 rounded-lg"
          >
            <option value="">— Select a user —</option>
            {users.map((u) => (
              <option key={u.uid} value={u.uid}>
                {u.email}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border p-3 rounded-lg"
          >
            <option value="todo">Todo</option>
            <option value="progress">In Progress</option>
            <option value="done">Done</option>
          </select>

          {editingTask ? (
            <button
              onClick={updateTask}
              className="bg-blue-600 text-white p-3 rounded-lg"
            >
              Update Task
            </button>
          ) : (
            <button
              onClick={addTask}
              className="bg-green-600 text-white p-3 rounded-lg"
            >
              Add Task
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-5">
        {tasks.map((task) => (
          <div key={task.id} className="border rounded-xl p-5 shadow-sm">
            <h2 className="text-xl font-semibold">{task.title}</h2>
            <p className="mt-2 text-gray-600">{task.description}</p>
            <div className="mt-3">
              <p><span className="font-bold">User:</span> {task.email || task.userId}</p>
              <p><span className="font-bold">Status:</span> {task.status}</p>
            </div>
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => startEdit(task)}
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
              >
                Edit
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskAdmin;