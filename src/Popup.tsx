import './Popup.css'

export default function Popup(
  {children}: {children?: React.ReactNode}
) {
  return (
    <div className='popupBg'>
      <div className='popupBlock'>
        {children}
      </div>
    </div>
  )
}
