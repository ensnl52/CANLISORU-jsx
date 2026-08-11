import 'bootstrap/dist/css/bootstrap.min.css'

function Lobi({ setSayfa }) {
  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

      <div
        className="card shadow p-4"
        style={{ maxWidth: '600px', width: '100%' }}
      >

        <div className="text-center mb-4">
          <h1 className="fw-bold">
            🎮 Oyun Lobisi
          </h1>

          <p className="text-muted">
            Oyuncuların katılması bekleniyor
          </p>
        </div>

        <div className="alert alert-primary text-center">
          <p className="mb-1">
            Oda Kodu
          </p>

          <h2 className="fw-bold mb-0">
            ABC123
          </h2>
        </div>

        <h5 className="mb-3">
          Oyuncular
        </h5>

        <div className="list-group mb-4">
          <div className="list-group-item">
            👤 Enes

            <span className="badge bg-primary float-end">
              Oda Sahibi
            </span>
          </div>
        </div>

        <div className="alert alert-warning text-center">
          Oyunun başlayabilmesi için en az 2 oyuncu gereklidir.
        </div>

        <button
          className="btn btn-success btn-lg w-100 mb-3"
          disabled
        >
          Oyunu Başlat
        </button>

        <button
          className="btn btn-outline-danger w-100"
          onClick={() => setSayfa('home')}
        >
          Lobiden Ayrıl
        </button>

      </div>

    </div>
  )
}

export default Lobi