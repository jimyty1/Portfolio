function DayWidget(props) {
  let date = props.selectedDay
  return (
    <div className="widget">
      {
        <div className='titleDate'>
          {date.toDateString()}
          <div>
            <input>
              
            </input>
          </div>
          </div>
      }
    </div>
  )
}

export default DayWidget;
