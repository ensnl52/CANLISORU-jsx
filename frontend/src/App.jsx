import './App.css'
import { useState } from 'react'

import Login from './components/Login'
import Register from './components/Register'
import Oyunkur from './components/Oyunkur'
import Home from './components/Home'
import Odayakatil from './components/Odayakatil'
import Lobi from './components/Lobi'
import Nasiloynanir from './components/Nasiloynanir'
import Ayarlar from './components/Ayarlar'

function App() {
  const [sayfa, setSayfa] = useState('login')

  return (
    <>
      {sayfa === 'login' && (
        <Login setSayfa={setSayfa} />
      )}

      {sayfa === 'register' && (
        <Register setSayfa={setSayfa} />
      )}

      {sayfa === 'home' && (
        <Home
          kullaniciAdi="Enes"
          setSayfa={setSayfa}
        />
      )}

      {sayfa === 'oyunkur' && (
        <Oyunkur setSayfa={setSayfa} />
      )}

      {sayfa === 'lobi' && (
        <Lobi setSayfa={setSayfa} />
      )}

      {sayfa === 'odayaKatil' && (
        <Odayakatil setSayfa={setSayfa} />
      )}

      {sayfa === 'nasilOynanir' && (
        <Nasiloynanir setSayfa={setSayfa} />
      )}
      {sayfa === 'ayarlar'&&(
        <Ayarlar setSayfa={setSayfa}/>
      )}
    </>
  )
}

export default App