// parent page 

// npm create vite@latest
// npm install axios react-bootstrap bootstrap
import { useState } from "react";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import "./App.css";
function App() {

  // Selected user for editing
  const [selectedUser, setSelectedUser] = useState(null);

  // Refresh table after add/update
  const [refresh, setRefresh] = useState(false);

  const reloadUsers = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="container">
      <h1>
        Student Managment System
      </h1>
      <p className="app-subtitle">Manage users quickly with a modern, responsive UI.</p>


      <UserForm
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
        reloadUsers={reloadUsers}
      />

      <hr />

      <UserTable
        setSelectedUser={setSelectedUser}
        refresh={refresh}
        reloadUsers={reloadUsers}
      />

    </div>
  );
}

export default App;