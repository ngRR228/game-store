import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './app/App'
import { BrowserRouter } from 'react-router-dom'

import store from '@/app/providers/store'
import { Provider } from 'react-redux'



createRoot(document.getElementById('root')).render(
  <BrowserRouter>

      <Provider store = {store} >
    <App />
      </Provider>

  </BrowserRouter>,
)
