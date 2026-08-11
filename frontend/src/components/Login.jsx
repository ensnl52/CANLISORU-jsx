import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react'

function Login({ setSayfa }) {
  const [kullaniciBilgisi, setKullaniciBilgisi] = useState('')
  const [sifre, setSifre] = useState('')

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

      <div
        className="card shadow p-4"
        style={{ maxWidth: '500px', width: '100%' }}
      >

        <div className="text-center mb-4">
          <h1 className="fw-bold">
            Canlı Rastgele Soru Oyunu
          </h1>

          <p className="text-muted">
            Hesabına giriş yap ve yarışmaya başla
          </p>
        </div>

        <div className="mb-3">
          <label className="form-label text-start d-block">
            Kullanıcı adı veya e-posta
          </label>

          <input
            type="text"
            className="form-control"
            placeholder="Kullanıcı adı veya e-postanızı giriniz."
            value={kullaniciBilgisi}
            onChange={(e) => setKullaniciBilgisi(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-start d-block">
            Şifre
          </label>

          <input
            type="password"
            className="form-control"
            placeholder="Şifrenizi giriniz"
            value={sifre}
            onChange={(e) => setSifre(e.target.value)}
          />
        </div>

        <button className="btn btn-danger btn-lg w-100"
        onClick={() => setSayfa('home')}>
          GİRİŞ YAP
        </button>

        <div className="text-center mt-3">
          <span>Hesabınız yok mu? </span>

          <button
            className="btn btn-link p-0"
            onClick={() => setSayfa('register')}
          >
            Kayıt Ol
          </button><br />
          <span>
            Admin olarak giriş yap 
          </span>
           <button
            className="btn btn-link p-0"
            onClick={() => setSayfa('adminlogin')}
          >
             Admin Giriş
          </button>
        </div>

      </div>

    </div>
  )
}

export default Login