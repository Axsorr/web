import './App.css'

function App() {
  return (
    <div className="terminal-container">
      <pre>
{`╔══════════════════════════════════════════════════╗
║  match-me.sh v1.0 — DevOps Networking            ║
║  Type 'help' for available commands.             ║
╚══════════════════════════════════════════════════╝

guest@matchme:~$ _`}
      </pre>
    </div>
  )
}

export default App