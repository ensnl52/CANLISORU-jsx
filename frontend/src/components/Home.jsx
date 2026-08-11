import 'bootstrap/dist/css/bootstrap.min.css'

function Home({ kullaniciAdi, setSayfa }) {
  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

      <div
        className="card shadow p-4 text-center"
        style={{ maxWidth: '500px', width: '100%' }}
      >

        <h1 className="fw-bold mb-2">
          Canlı Rastgele Soru Oyunu
        </h1>

        <p className="text-muted">
          Hoş geldin, {kullaniciAdi}!
        </p>

        <button
          className="btn btn-primary btn-lg w-100 mb-3"
          onClick={() => setSayfa('oyunkur')}
        >
          Oyun Kur
        </button>

        <button
          className="btn btn-success btn-lg w-100 mb-3"
          onClick={() => setSayfa('odayaKatil')}
        >
          Odaya Katıl
        </button>

        <button
          className="btn btn-info btn-lg w-100 mb-3"
          onClick={() => setSayfa('nasilOynanir')}
        >
          Nasıl Oynanır?
        </button>

        <button
          className="btn btn-secondary btn-lg w-100 mb-3"
          onClick={() => setSayfa('ayarlar')}
        >
          Ayarlar
        </button>


        <hr />

        <button
          className="btn btn-outline-danger w-100"
          onClick={() => setSayfa('login')}
        >
          Çıkış Yap
        </button>

      </div>

    </div>
  )
}

export default Home