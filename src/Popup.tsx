import { type MouseEvent } from 'react'
import './Popup.css'

interface PopupProps {
  isOpened: boolean,
  onClose: () => void,
  handleOverlayClick: (e: MouseEvent) => void,
  label: string,
  children?: React.ReactNode
}

export default function Popup({isOpened, onClose, handleOverlayClick, label, children}: PopupProps) {
  if (!isOpened) return null

  return (
    <div id='popupBg' onClick={handleOverlayClick}>
      <div id='popupBlock'>
        <div className='header'>
          <p>{label}</p>
          <div className="closeButton" onClick={onClose}>
            <img alt='C'></img>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

export function PopupContentColumn() {
  return (
    <p>Контент редактирования колонки</p>
  )
}

export function PopupContentCard() {
  return (
    <p>Конткнт редактирования карточки</p>
  )
}
