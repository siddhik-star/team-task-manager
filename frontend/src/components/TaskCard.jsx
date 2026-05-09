function TaskCard({ title, status }) {
  return (
    <div style={{
      background: 'white',
      padding: '20px',
      borderRadius: '10px',
      marginTop: '20px',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)'
    }}>
      
      <h2>{title}</h2>

      <p>Status: {status}</p>

      <button style={{
        padding: '10px',
        marginTop: '10px'
      }}>
        Update Status
      </button>

    </div>
  );
}

export default TaskCard;