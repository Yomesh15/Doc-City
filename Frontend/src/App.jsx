import react from "react"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Navbar } from "./component/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Footer from "./component/Footer";
import { Doctors } from "./pages/Doctors";
import { Details } from "./pages/Details";
import { AdminHome } from "./Admin/AdminHome";
import { AddDoctor } from "./Admin/AddDoctor";
import { BookAppointment } from "./pages/BookAppointment";
import Doctor from "./pages/Doctor/Doctor";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />

        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:id" element={<Details />} />

        <Route path="/bookappointment/:id" element={<BookAppointment />} />
        <Route path="/doctor/appointments" element={<Doctor />} />


        <Route path="/admin" element={<AdminHome />} />
        <Route path="/admin/adddoctor" element={<AddDoctor />} />

      </Routes>

      <Footer />

      <ToastContainer />
    </>
  )
}

export default App;