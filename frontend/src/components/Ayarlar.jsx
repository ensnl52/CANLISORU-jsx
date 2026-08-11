import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react'
function Ayarlar({setSayfa}){
   const [kullaniciAdi, setkullaniciAdi ] = useState('')
return(
 
  <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

      <div
        className="card shadow p-4"
        style={{ maxWidth: '500px', width: '100%' }}
      >

        <div className="text-center mb-4">
          <h1 className="fw-bold">
            ⚙️ Ayarlar
          </h1>

          <p className="text-muted">
            Hesap bilgilerinizi düzenleyin
          </p>
        </div>

        <div className="mb-3">
          <label className="form-label">
            Kullanıcı Adı
          </label>

          <input
          
            className="form-control"
            
            placeholder="Yeni Kullanıcı Adını Giriniz"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            E-posta
          </label>

          <input
            type="email"
            className="form-control"
            placeholder="E-posta adresinizi giriniz"
          />
        </div>

        <div className="mb-4">
          <label className="form-label">
            Yeni Şifre
          </label>

          <input
            type="password"
            className="form-control"
            placeholder="Yeni şifrenizi giriniz"
          />
        </div>

        <button className="btn btn-primary btn-lg w-100 mb-3">
          Değişiklikleri Kaydet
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
export default Ayarlar