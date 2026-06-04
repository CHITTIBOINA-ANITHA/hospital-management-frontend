import {BrowserRouter,Routes,Route} from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Appointments from "./pages/Appointments"
import Diagnosis from "./pages/Diagnosis"
import Discharge from "./pages/Discharge"
import Doctors from "./pages/Doctors"
import Patients from "./pages/Patients"
function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
          path="/"
          element={<Register/>}
        />
          <Route path="/login" element={<Login/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/doctors" element={<Doctors/>}/>
          <Route path="/patients" element={<Patients/>}/>
          <Route path="/appointments" element={<Appointments/>}/>
          <Route path="/diagnosis" element={<Diagnosis/>}/>
          <Route path="/discharge" element={<Discharge/>}/>         
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
