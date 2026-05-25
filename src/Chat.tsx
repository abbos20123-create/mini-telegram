import { useEffect, useState } from "react";
import { onValue, push, ref, remove, set, update } from "firebase/database";
import { auth, realtimeDataBase } from "./firebase/firebase";
import { useNavigate } from "react-router-dom";


export type Messages = {
  id:string
  text:string
  user:string|null
}

const Chat = () => {
  const [messages,setMessages]=useState<Messages[]>([])
  const [title,setTitle]=useState("")
  const [editingId,setEditingId]=useState<string | null>(null)


  const currentUser=auth.currentUser?.email;
  const navigate=useNavigate()



  useEffect(()=>{
    const messagesRef=ref(realtimeDataBase, "messages/");
  

    const unsubscribe=onValue(messagesRef,(snapshot)=>{
      const data = snapshot.val();

      if (data) {
        const list=Object.keys(data).map((key)=>({
          id: key,
          ...data[key],
        }))

        setMessages(list)
      } else {
        setMessages([])
      }
    })
    return ()=>unsubscribe()

    


  }, [])

  const sendMessage=()=>{
    if (!title) return;

    const messagesRef=ref(realtimeDataBase, "messages/")
    const newMessageRef=push(messagesRef)

    set(newMessageRef, {
      text: title,
      user: currentUser,
    })

    setTitle("")
  };

  const deleteMessage=(id:string)=>{
    const itemRef=ref(realtimeDataBase, `messages/${id}`);
    remove(itemRef)
  }

  const updateMessage=async (id:string)=>{
    if (!title) return;

    const messageRef=ref(realtimeDataBase,`messages/${id}`);

    try {
      await update(messageRef, {
        text:title,
        user:currentUser,
      });

      setTitle("")
      setEditingId(null)
    } catch(error){
      console.log(error);
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl h-[90vh] bg-slate-800/80 backdrop-blur-lg border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-slate-900/40">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Chat App
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Welcome {currentUser}
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            className="w-10 h-10 rounded-full bg-red-500 hover:bg-red-600 transition flex items-center justify-center text-white font-bold"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {messages.map((m)=>(
            <div
              key={m.id}
              className={`flex ${
                m.user===currentUser
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div className="relative max-w-[75%] group">
                
                <p
                  className={`text-xs mb-1 px-2 ${
                    m.user === currentUser
                      ? "text-right text-slate-400"
                      : "text-left text-slate-500"
                  }`}
                >
                  {m.user}
                </p>

                <div
                  className={`rounded-2xl px-5 py-3 shadow-lg wrap-break-word ${
                    m.user === currentUser
                      ? "bg-blue-500 text-white rounded-br-sm"
                      : "bg-slate-700 text-slate-100 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>

                <div className="absolute -top-3 right-0 hidden group-hover:flex gap-2">
                  
                  <button
                    onClick={() => {
                      setTitle(m.text)
                      setEditingId(m.id)
                    }}
                    className="w-8 h-8 rounded-full bg-yellow-500 hover:bg-yellow-600 text-white text-sm shadow-md transition"
                  >
                    ✏️
                  </button>

                  <button
                    onClick={() => deleteMessage(m.id)}
                    className="w-8 h-8 rounded-full bg-red-500 hover:bg-red-600 text-white text-sm shadow-md transition"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-700 bg-slate-900/40">
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Write your message..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 bg-slate-700 text-white placeholder-slate-400 px-5 py-3 rounded-2xl outline-none border border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition"
            />

            <button
              onClick={() => {
                if (editingId!==null) {
                  updateMessage(editingId);
                } else {
                  sendMessage();
                }
              }}
              className={`px-6 py-3 rounded-2xl font-semibold text-white shadow-lg transition ${
                editingId
                  ? "bg-yellow-500 hover:bg-yellow-600"
                  : "bg-blue-500 hover:bg-blue-600"
              }`}
            >
              {editingId ? "Update" : "Send"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;