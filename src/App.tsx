import './App.css'
import Workspace from './Workspace.js'

export default function App() {
  return (
    <div id='app'>
      <div id='header'>
        Канбан-доска
      </div>
      <Workspace></Workspace>
    </div>
  )
}
