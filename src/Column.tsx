import './Column.css'

export default function Column(
  {children}: {children?: React.ReactNode}
) {
  return (
    <div className='column'>
      <div className='header'>
        <div className='text'>/// Название столбца</div>
        <div className='editButton'>
          <img alt='E'></img>
        </div>
      </div>
      <div className='cards'>
        { children }
      </div>
    </div>
  )
}

export function ColumnAdd(
  { onClick }: { onClick: () => void }
) {
  return (
    <div className='column' id='column_add' onClick={onClick}>
      <div className='header'>
        <img alt='A'></img>
      </div>
    </div>
  )
}
