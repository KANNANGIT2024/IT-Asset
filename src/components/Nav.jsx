import React from 'react'
import { Bell, MessageCircleMore, Phone, CalendarDays, Tent } from 'lucide-react';
import './Nav.css';

function Nav() {
  return (
    <div className="nav-container">

      <div className="nav-item">
        <Bell />
        <h4>Activity</h4>
      </div>

      <div className="nav-item">
        <MessageCircleMore />
        <h4>Chat</h4>
      </div>

      <div className="nav-item">
        <Phone />
        <h4>Call</h4>
      </div>

      <div className="nav-item">
        <CalendarDays />
        <h4>Calendar</h4>
      </div>

      <div className="nav-item">
        <Tent />
        <h4>Asset Mana..</h4>
      </div>

    </div>
  )
}

export default Nav