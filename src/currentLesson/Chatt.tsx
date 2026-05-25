import { onValue, push, ref, set } from "firebase/database";
import { useEffect, useState } from "react";
import { auth, realtimeDataBase } from "../firebase/firebase";
import { useAuthContext } from "../providers/authProviders";
import { Navigate, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";

type MessageType = {
  id: string;
  message: string;
  userId: string;
};

const Chatt = () => {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [input, setInput] = useState("");

  const { user } = useAuthContext();
  const navigate=useNavigate();



  if(!user){
    return <Navigate to="/login"/>
  }



  const handleSaveMessage = async () => {
    if (!input) return

    const messagesRef = ref(realtimeDataBase, "messages/");
    const newMessageRef = push(messagesRef);

    await set(newMessageRef, {
      message: input,
      userId: user?.uid,
    });

    setInput("")
  }

  const handleLogout=async()=>{
  try{
    await signOut(auth)
    navigate("/login")

  }
  catch(error){
    console.log(error);
  }  
    
  }

useEffect(()=>{
    const messagesRef = ref(realtimeDataBase, 'messages/');
    
    // onValue - har qanday o'zgarishni darhol sezadi
    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // JSON objectni arrayga aylantirish
        const list = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setMessages(list);
      } else {
        setMessages([]);
      }
    });

    return () => unsubscribe();
},[])



  return (
    <div className="container p-4">
      <button onClick={handleLogout} className="btn btn-danger">log out</button>
      <div className="bg-white shadow-md rounded-lg max-w-3xl w-full mx-auto">
        {/* HEADER */}
        <div className="p-4 border-b bg-blue-500 text-white rounded-t-lg flex justify-between items-center">
          <p className="text-xl font-semibold mb-0">Chat app</p>
          <p className="text-sm opacity-75 mb-0">Logged in as: {user?.email}</p>
        </div>

        {/* MESSAGES */}
        <div className="p-4 h-101 overflow-y-auto">

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`mb-2 ${
                msg.userId === user?.uid ? "text-right" : "text-left"
              }`}
            >
              <p
                className={`rounded-lg py-2 px-4 inline-block ${
                  msg.userId === user?.uid
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-black"
                }`}
              >
                {msg.message}
              </p>
            </div>
          ))}

        </div>

        <div className="p-4 border-t flex">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Type a message..."
            className="w-full px-3 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleSaveMessage}
            className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600 transition duration-300"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
};

export default Chatt;