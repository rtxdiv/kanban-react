import './Workspace.css'
import Column, { ColumnAdd } from './Column'
import Card, { CardAdd } from './Card'

export default function Workspace() {
  return (
    <div id='workspace'>
      <Column>
        <Card></Card>
        <Card></Card>
        <Card></Card>
        <CardAdd></CardAdd>
      </Column>
      <Column>
        <Card></Card>
        <Card></Card>
        <CardAdd></CardAdd>
      </Column>
      <Column>
        <Card></Card>
        <CardAdd></CardAdd>
      </Column>
      <ColumnAdd></ColumnAdd>
    </div>
  )
}
