import './Column.css'

export default function Column(
  {children}: {children?: React.ReactNode}
) {
  return (
    <div className='column'>
      <div className='header'>
        <div className='label'>Некоторый текст Некоторый текст</div>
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

export function ColumnAdd() {
  return (
    <div className='column' id='column_add'>
      <div className='header'>
        <img alt='A'></img>
      </div>
    </div>
  )
}
