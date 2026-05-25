// ...existing code...
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import AllTasks from "./AllTasks";
import MyTasks from "./MyTasks";


function Home() {
  const navigate = useNavigate();

  const logout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-800">

      <aside className="w-86 bg-white border-r border-gray-200 p-6 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-indigo-600">Tasks</h1>
            <p className="text-xs text-gray-500 mt-0.5">Organize and track work</p>
          </div>

          <button
            onClick={logout}
            className="ml-3 inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-3 py-2 rounded-md shadow-sm transition"
          >
            Logout
          </button>
        </div>

        <div className="flex items-center gap-3 px-1 py-2 bg-indigo-50 rounded-lg mb-4">
          <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold">U</div>
          <div>
            <div className="text-sm font-medium text-gray-900"></div>
            <div className="text-xs text-gray-500">Quick actions</div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto -mx-6 px-6">
          <AllTasks />
        </div>

        <div className="pt-4 mt-4 border-t border-gray-100">
          <div className="text-xs text-gray-500">Tip</div>
          <div className="text-sm text-gray-700 mt-2">Drag tasks to move them between columns in the board.</div>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">My Board</h2>
            <p className="text-sm text-gray-500">Personal tasks and progress</p>
          </div>
        </header>

        <section className="bg-linear-to-b from-white to-gray-50 p-6 rounded-2xl shadow-sm min-h-[70vh]">
          <MyTasks />
        </section>
      </main>

    </div>
  );
}

export default Home;
// ...existing code...