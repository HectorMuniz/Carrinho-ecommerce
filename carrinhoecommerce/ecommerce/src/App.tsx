import {router} from './router'
import { RouterProvider } from 'react-router-dom'
import './App.css'

import CartProvider from './contexts/CartContext'
import { Toaster } from 'react-hot-toast'


function App() {

  return (
    <CartProvider>
      <Toaster
        position="top-right"
        reverseOrder={false}
      />
      <RouterProvider router={router} />
    </CartProvider>
    
  )
}

export default App
