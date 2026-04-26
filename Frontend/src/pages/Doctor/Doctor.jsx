import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../css/doctor.css"
import { toast } from "react-toastify";

const Doctor = () => {
  const [appointments, setAppointments] = useState([]);


  const doctorId = "69e8e668c982e9962ac2272d";

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/appointments/doctor/${doctorId}`
      );
      setAppointments(res.data.appointments);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load appointments");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/appointments/update/${id}`,
        { status }
      );

      toast.success(`Appointment ${status}`);
      fetchAppointments(); // refresh list
    } catch (err) {
      console.log(err);
      toast.error("Error updating status");
    }
  };

  return (
    <div className="doc-appointments-container">
      <h2>Patient Appointments</h2>

      {appointments.length === 0 ? (
        <p className="naf">No appointments found</p>
      ) : (
        <div className="appointments-list">
          {appointments.map((app) => (
            <div key={app._id} className="appointment-card">
              
              <h3>{app.patientName}</h3>
              <p><b>Phone:</b> {app.phone}</p>
              <p><b>Problem:</b> {app.problem}</p>
              <p><b>Date:</b> {app.date}</p>
              <p><b>Time:</b> {app.time}</p>

              <p className={`status ${app.status}`}>
                Status: {app.status}
              </p>

              {app.status === "pending" && (
                <div className="actions">
                  <button
                    className="accept"
                    onClick={() => handleStatus(app._id, "accepted")}
                  >
                    Accept
                  </button>

                  <button
                    className="reject"
                    onClick={() => handleStatus(app._id, "rejected")}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Doctor;