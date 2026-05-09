import { useState } from "react";

function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Build Login Page", status: "Pending" },
    { id: 2, title: "Create Dashboard", status: "Completed" },
    { id: 3, title: "Connect Backend", status: "In Progress" },
  ]);

  const addTask = () => {
    const newTask = {
      id: Date.now(),
      title: "New Task",
      status: "Pending",
    };

    setTasks([...tasks, newTask]);
  };

  return (
    <div style={{
      background: '#f2f2f2',
      minHeight: '100vh'
    }}>

      {/* HEADER */}
      <div style={{
        background: '#222',
        color: 'white',
        padding: '15px',
        display: 'flex',
        justifyContent: 'space-between'
      }}>
        
        <h2>Team Task Manager</h2>

        <div>
          <button style={{ padding: '8px', marginRight: '10px' }}>
            Login
          </button>

          <button style={{ padding: '8px' }}>
            Signup
          </button>
        </div>

      </div>

      {/* BODY */}
      <div style={{ padding: '20px' }}>

        <h1>Team Task Manager Dashboard</h1>

        {/* ADD TASK BUTTON */}
        <button
          onClick={addTask}
          style={{
            padding: '10px 20px',
            marginTop: '20px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Add New Task
        </button>

        {/* TASK LIST */}
        {tasks.map((task) => (
          <div key={task.id} style={{
            background: 'white',
            padding: '20px',
            borderRadius: '10px',
            marginTop: '20px'
          }}>
            <h2>{task.title}</h2>
            <p>Status: {task.status}</p>
            <button>Update Status</button>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Dashboard;