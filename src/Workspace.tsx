import './Workspace.css'
import Column from './Column'
import Card from './Card'

export default function Workspace() {
  return (
    <div id='workspace'>
      <Column>
        <Card></Card>
        <Card></Card>
        <Card></Card>
      </Column>
      <Column>
        <Card></Card>
        <Card></Card>
      </Column>
      <Column>
        <Card></Card>
      </Column>
    </div>
  )
}
