import { Route, Routes } from "react-router-dom"

import { AuthProvider } from "./providers/authProviders"
import Home from "./taskManager/Home"
import TaskRegister from "./taskManager/TaskRegister"
import TaskLogin from "./taskManager/TaskLogin"
import TaskAdmin from "./taskManager/TaskAdmin"
import Registerr from "./currentLesson/Registerr"
import Loginn from "./currentLesson/Loginn"
import Chatt from "./currentLesson/Chatt"







function App() {


  



  
  return (
    <div>
 <AuthProvider>
     <Routes>
      <Route path="/" element={<Registerr />} />
      <Route path="/login" element={<Loginn />} />
       <Route path="/chat" element={<Chatt />} />
    </Routes>

 </AuthProvider>

    </div>
  )
}

export default App