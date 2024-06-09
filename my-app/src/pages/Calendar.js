import '../css/Calendar.css';
import '../css/cylinder.css';
import '../fonts/Bayon-Regular.ttf';
import '../fonts/Amelaryas.otf';
import { Link } from 'react-router-dom';
import React, { Component } from 'react';
import CalendarDays from '../js/CalendarDays';
import DayWidget from "../js/DayWidget";

export default class Calendar extends Component
{
  constructor()
  {
    super();
  
    this.weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    this.months = ['January', 'February', 'March', 'April', 'May', 'June', 
          'July', 'August', 'September', 'October', 'November', 'December'];
  
    this.state = {
      currentDay: new Date(),
      selectedDay: new Date()
    }
  }

  changeCurrentDay = (day) => {
    this.setState({ currentDay: new Date(day.year, day.month, day.number) });
    console.log(day['date'])
    return this.state.currentDay
  }
  changeSelectedDay = (day) => {
    this.setState({ selectedDay: new Date(day.year, day.month, day.number) });
    console.log(day['date'])
  }
  

  render() {
    return (
      <div className="calendar">
        <div className="calendar-header">
          <h2>{this.months[this.state.selectedDay.getMonth()]} {this.state.selectedDay.getFullYear()}</h2>
        </div>
        <div className="calendar-body">
          <div className="table-header">
            {
              this.weekdays.map((weekday) => {
                return <div className="weekday"><p>{weekday}</p></div>
              })
            }
          </div>
          <CalendarDays day={this.state.selectedDay} changeSelectedDay={this.changeSelectedDay}
                        dayT = {this.state.currentDay} changeCurrentDay={this.changeCurrentDay}
          
          />
        </div>
        <div className='widget-container'>
          <DayWidget selectedDay ={this.state.selectedDay }/>
        </div>
        
      </div>
    )
  }
}
