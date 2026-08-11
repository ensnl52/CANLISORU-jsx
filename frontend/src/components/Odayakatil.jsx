import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react'

function Odayakatil({ setSayfa }) {

  const [odaKodu, setOdaKodu] = useState('')

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

      <div
        className="card shadow p-4"
        style={{ maxWidth: '500px', width: '100%' }}
      >

        <div className="text-center mb-4">
          <h1 className="fw-bold">
            🚪 Odaya Katıl
          </h1>

          <p className="text-muted">
            Katılmak istediğin odanın kodunu gir
          </p>
        </div>

        <div className="mb-4">

          <label className="form-label text-start d-block">
            Oda Kodu
          </label>

          <input
            type="text"
            className="form-control text-center"
            placeholder="Örn: ABC123"
            value={odaKodu}
            onChange={(e) =>
              setOdaKodu(e.target.value.toUpperCase())
            }
          />

        </div>

        <button
          className="btn btn-success btn-lg w-100 mb-3"
          onClick={() => setSayfa('lobi')}
        >
          Odaya Katıl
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

export default Odayakatil