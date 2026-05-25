import { useEffect, useState } from "react";
import { onValue, push, ref, set,} from "firebase/database";
import { realtimeDataBase } from "../firebase/firebase";
import { useAuthContext } from "../providers/authProviders";

export type TaskType = {
  id: string;
  title: string;
  description: string;
  userId: string;
  status: string;
  email:string
};

function AllTasks() {
  const [title, setTitle] = useState("");
  const [description, setDescription]=useState("");
  const { user } = useAuthContext();

  const [tasks, setTasks] = useState<TaskType[]>([]);


  const addTask = async () => {
    if (!title) return;

    const tasksRef = ref(
      realtimeDataBase,
      "tasks/"
    )

    const newTaskRef = push(tasksRef);

    await set(newTaskRef, {
      id: newTaskRef.key,
      title,
      description,
      userId: user?.uid,
      status: "todo",
        email:user?.email
    });

    setTitle("");
    setDescription("");
  };


  useEffect(()=>{
    const messagesRef = ref(realtimeDataBase, 'tasks/');
    

    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {

        const list = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setTasks(list);
      } else {
        setTasks([]);
      }
    });

    return () => unsubscribe();
},[])







  return (
    <div>


      <div className=" mb-2 bg-linear-to-r from-indigo-100 via-white to-pink-100 p-6 rounded-2xl shadow-md border border-gray-100">
        {user?.email && (
          <p className="text-sm text-gray-600 mb-3">
            Logged in as: <span className="font-medium text-gray-800">{user.email}</span>
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="col-span-1 md:col-span-2 w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
          />

          <button
            onClick={addTask}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-lg flex items-center justify-center shadow-sm transition"
          >
            Add Task
          </button>

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="md:col-span-3 w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 transition h-24"
          />
        </div>
      </div>


      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="border rounded-lg p-3 bg-gray-50"
          >
            <h2 className="font-bold">
              {task.title}
            </h2>

            <p className="text-sm text-gray-600">
              {task.description}
            </p>

            <p className="text-xs mt-2">
              {task.status}
            </p>
            <p>{task?.email}</p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default AllTasks;