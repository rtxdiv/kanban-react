import './Card.css'

export default function Card() {
  return (
    <div className='card'>
      <div className='label'>Заголовок</div>
      <div className='progressBlock'>
        <div className='progressBar'>
          <div className='completedBar'></div>
        </div>
      </div>
      <div className='textBlock'>
        <div className='text'>Текст задачи текст задачи текст задачи текст задачи текст задачи</div>
        <div className='editButton'>
          <img alt='E'></img>
        </div>
      </div>
      <div className='comments'>Некоторые комментарии к этой карточке включая списки заметки временные данные списки заметки временные данные списки заметки временные данные списки заметки временные данные</div>
      <div className='time'>
        <div className='created'>
          <img alt='C'></img>
          <p>10 дек. 2026</p>
        </div>
        <div className='deadline'>
          <img alt='D'></img>
          <p>20 дек. 2026</p>
        </div>
      </div>
    </div>
  )
}

export function CardAdd(
  { onClick }: { onClick: () => void }
) {
  return (
    <div className='card' id='card_add' onClick={onClick}>
      <img alt='A'></img>
    </div>
  )
}
