import { useState, type MouseEvent } from 'react'
import './App.css'
import Column, { ColumnAdd } from './Column'
import Card, { CardAdd } from './Card'
import Popup, { PopupContentColumn, PopupContentCard } from './Popup'

export default function App() {
  const [popupIsOpened, setPopupIsOpened] = useState<boolean>(false)
  const [popupContent, setPopupContent] = useState(null)
  const [popupLabel, setPopupLabel] = useState(null)

  const openPopup = (label: string = 'Окно', content: any = null) => {
    setPopupContent(content)
    setPopupIsOpened(true)
  }
  const closePopup = () => setPopupIsOpened(false)
  const handleOverlayClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget) {
      closePopup()
    }
  }

  return (
    <div id='app'>
      <div id='header'>
        Канбан-доска
      </div>

      <div id='workspace'>
        <Column>
          <Card></Card>
          <Card></Card>
          <Card></Card>
          <CardAdd onClick={openPopup}></CardAdd>
        </Column>
        <Column>
          <Card></Card>
          <Card></Card>
          <CardAdd onClick={openPopup}></CardAdd>
        </Column>
        <Column>
          <Card></Card>
          <CardAdd onClick={openPopup}></CardAdd>
        </Column>
        <ColumnAdd onClick={openPopup}></ColumnAdd>

        <Popup
          isOpened={popupIsOpened}
          onClose={closePopup}
          handleOverlayClick={handleOverlayClick}
          label='Заголовок окна'
        >
        </Popup>
      </div>
    </div>
  )
}
