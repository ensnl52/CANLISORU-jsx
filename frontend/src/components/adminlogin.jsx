import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react'
function adminlogin({setSayfa}){
const [adminbilgisi , setadminbilgisi ] =useState('')
const [adminsifre, setadminsifre] =useState('')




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
           Admin Hesabına giriş yap 
          </p>
        </div>

        <div className="mb-3">
          <label className="form-label text-start d-block">
            Admin Kullanıcı Adı
          </label>

          <input
            type="text"
            className="form-control"
            placeholder="Admin Kullanıcı adını giriniz "
            value={adminbilgisi}
            onChange={(e) => setadminbilgisi(e.target.value)}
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
            value={admi}
            onChange={(e) => setadminsifre(e.target.value)}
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
export default adminlogin