import './Popup.css'

interface PopupProps {
  isOpened: boolean,
  onClose: () => void,
  label: string,
  children?: React.ReactNode
}

export default function Popup({isOpened, onClose, label, children}: PopupProps) {
  if (!isOpened) return null

  return (
    <div className='popupBg'>
      <div className='popupBlock'>
        <div className='header'>
          <p>{label}</p>
          <div className="closeButton">
            <img alt='C'></img>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}
