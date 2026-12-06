import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { FavoritesProvider } from './lib/favorites.jsx'
import { FournisseurLangue } from './lib/langue.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <FournisseurLangue>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </FournisseurLangue>
    </BrowserRouter>
  </React.StrictMode>,
)
