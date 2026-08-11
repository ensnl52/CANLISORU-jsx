import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react'


  function odaKoduOlustur() {
    const karakterler = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let kod = ''

    for (let i = 0; i < 6; i++) {
      kod += karakterler[Math.floor(Math.random() * karakterler.length)]
    }

    return kod
  }

function Oyunkur({ setSayfa }) {
  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

      <div
        className="card shadow p-4"
        style={{ maxWidth: '500px', width: '100%' }}
      >

        <div className="text-center mb-4">
          <h1 className="fw-bold">
            🎮 Oyun Kur
          </h1>

          <p className="text-muted">
            Yeni bir oyun odası oluştur
          </p>
        </div>

        <div className="alert alert-info">
          Oyunun başlayabilmesi için en az 2 oyuncu gereklidir.
        </div>

        <div className="mb-3">
          <label className="form-label">
            Soru Sayısı
          </label>

          <input
            type="text"
            className="form-control"
            value="20"
            disabled
          />
        </div>

        <div className="mb-4">
          <label className="form-label">
            Soru Süresi
          </label>

          <input
            type="text"
            className="form-control"
            value="15 saniye"
            disabled
          />
        </div>

        <button
  className="btn btn-primary btn-lg w-100 mb-3"
  onClick={() => setSayfa('lobi')}
>
  Odayı Oluştur
</button>   

        <button
          className="btn btn-outline-secondary w-100"
          onClick={() => setSayfa('home')}
        >
          🏠 Ana Menüye Dön
        </button>

      </div>

    </div>
  )
}

export default Oyunkur