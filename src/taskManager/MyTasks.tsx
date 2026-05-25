// ...existing code...
import { useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable,} from "@hello-pangea/dnd";
import {onValue,ref,remove,update,} from "firebase/database";
import {realtimeDataBase} from "../firebase/firebase";
import type { TaskType } from "./AllTasks";
import { useAuthContext } from "../providers/authProviders";

function MyTasks() {
  const [tasks, setTasks] = useState<TaskType[]>([])


  const { user } = useAuthContext();

  useEffect(()=>{
    const messagesRef = ref(realtimeDataBase, 'tasks/');


    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {

        const list = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        const myTasks = list.filter(
          (task) =>
            task.userId === user?.uid
        );
        setTasks(myTasks);
      } else {
        setTasks([]);
      }
    });

    return () => unsubscribe();
},[])

  const columns = {
    todo: tasks.filter(
      (task)=>task.status==="todo"
    ),

    progress: tasks.filter(
      (task) =>task.status==="progress"
    ),

    done: tasks.filter(
      (task)=>task.status==="done"
    ),
  };

  const onDragEnd = async (result:any)=>{
    if (!result.destination) return;

    const taskId=result.draggableId
    const newStatus=result.destination.droppableId

    const taskRef = ref(realtimeDataBase,`tasks/${taskId}`);

    await update(taskRef, {status:newStatus})
  }


  const deleteMessage = (id: string) => {
    const itemRef = ref(realtimeDataBase, `tasks/${id}`);
    remove(itemRef);
  };


  return (
    <DragDropContext
      onDragEnd={onDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-6rem)] p-4">

        {Object.entries(columns).map(
          ([columnId, columnTasks]) => (
            <Droppable
              droppableId={columnId}
              key={columnId}
            >
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="bg-linear-to-b from-white to-gray-50 rounded-2xl p-5 min-h-90 shadow-sm border border-gray-100 flex flex-col"
                >
                  <h2 className="text-sm md:text-lg font-semibold mb-3 flex items-center justify-between">
                    <span className="capitalize">{columnId}</span>
                    <span className="inline-flex items-center justify-center bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
                      {columnTasks.length}
                    </span>
                  </h2>

                  <div className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-2">
                    {columnTasks.map(
                      (task, index) => (
                        <Draggable
                          key={task.id}
                          draggableId={task.id}
                          index={index}
                        >
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition transform hover:-translate-y-0.5 cursor-grab border border-gray-100"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <h3 className="font-medium text-gray-900 text-sm md:text-base">
                                    {task.title}
                                  </h3>

                                  <p className="text-xs md:text-sm text-gray-500 mt-1">
                                    {task.description}
                                  </p>
                                </div>

                                <div className="flex flex-col items-end gap-2">
                                  <span className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-600">
                                    {task.status}
                                  </span>
                                </div>
                              </div>

                              {task.status === "done" && (
                                <div className="mt-3 flex justify-end">
                                  <button
                                    className="inline-flex items-center gap-2 text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md focus:outline-none"
                                    onClick={() => deleteMessage(task.id)}
                                  >
                                    Delete
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </Draggable>
                      )
                    )}

                    {provided.placeholder}

                  </div>
                </div>
              )}
            </Droppable>
          )
        )}

      </div>
    </DragDropContext>
  );
}

export default MyTasks;
// ...existing code...