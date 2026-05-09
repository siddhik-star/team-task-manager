function Navbar() {
  return (
    <div style={{
      background: '#222',
      color: 'white',
      padding: '15px',
      display: 'flex',
      justifyContent: 'space-between'
    }}>
      
      <h2>Team Task Manager</h2>

      <div>
        <button style={{
          padding: '8px',
          marginRight: '10px'
        }}>
          Login
        </button>

        <button style={{
          padding: '8px'
        }}>
          Signup
        </button>
      </div>

    </div>
  );
}

export default Navbar;