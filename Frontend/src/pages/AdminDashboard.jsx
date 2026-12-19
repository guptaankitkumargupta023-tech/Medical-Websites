import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {

  const [admin, setAdmin] = useState({});

  useEffect(() => {

    axios
      .get("http://localhost:3000/admin/dashboard")
      .then((res) => {

        setAdmin(res.data.admin);

      })
      .catch((err) => {

        console.log(err);

      });

  }, []);

  return (

    <div>

      <h1>Admin Dashboard</h1>

      <h3>Name : {admin.name}</h3>

      <h3>Email : {admin.email}</h3>

    </div>

  );

}

export default AdminDashboard;