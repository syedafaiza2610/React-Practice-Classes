import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {App}  from './App.jsx'
import Series from './components/Series.jsx'
import Profile from './components/Profile.jsx'
import EventHandling from './components/EventHandling.jsx'
import EventProps from './components/EventProps.jsx'
import { EventPropagation } from './components/EventPropagation.jsx'
import CounterApp from './components/States.jsx'
import { ToggleSwitch } from './components/projects/ToggleSwitch/ToggleSwtich.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToggleSwitch/>
    {/* <CounterApp /> */}
    {/* <EventPropagation /> */}
    {/* <EventProps /> */}
    {/* <EventHandling /> */}
    {/* <App/> */}
    {/* <Series /> */}
    {/* <Profile/> */}
  </StrictMode>,
)
