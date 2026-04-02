
import { useState, useEffect } from 'react';
import './ProfilSaya.css';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import MovieRow from '../../components/MovieRow/MovieRow';
import { getProfile, updateProfile } from '../../services/api';
import useWatchlistStore from '../../store/useWatchlistStore';

const ProfilSaya = () => {
  
  const [profile, setProfile] = useState({
    username: '',
    email: '',
    password: '',
    avatar: '/avatar.png',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [editField, setEditField] = useState(null); 

  const { watchlist, fetchWatchlist } = useWatchlistStore();

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (err) {
        console.error('Gagal memuat profil:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
    fetchWatchlist();
  }, [fetchWatchlist]);

  const handleEdit = (field) => {
    setEditField(field);
    setSuccessMsg('');
  };

  const handleChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccessMsg('');
    try {
      await updateProfile(profile);
      setSuccessMsg('Profil berhasil disimpan! ✅');
      setEditField(null);
    } catch (err) {
      console.error('Gagal menyimpan profil:', err);
      setSuccessMsg('Gagal menyimpan profil. ❌');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profil-page">
        <Navbar />
        <main className="profil-main">
          <p style={{ color: '#9CA3AF', textAlign: 'center', marginTop: 80 }}>
            Memuat profil...
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className="profil-page">
      <Navbar />

      <main className="profil-main">
        <h1 className="profil-title">Profil Saya</h1>
        
        <div className="profil-content">
          
          <div className="profil-form-section">
            
            <div className="profil-avatar-row">
              <img src={profile.avatar} alt="Avatar" className="profil-avatar" />
              <div className="profil-avatar-info">
                <button className="profil-ubah-foto-btn">Ubah Foto</button>
                <span className="profil-foto-hint"><img src="/upload.svg" alt="Upload" className="profil-upload-icon" /> Maksimal 2MB</span>
              </div>
            </div>

            <div className="profil-fields">
              
              <div className="profil-field">
                <label className="profil-field-label">Nama Pengguna</label>
                <div className="profil-field-input-wrapper">
                  <input
                    type="text"
                    value={profile.username}
                    onChange={(e) => handleChange('username', e.target.value)}
                    disabled={editField !== 'username'}
                    className={`profil-field-input ${editField === 'username' ? 'editing' : ''}`}
                  />
                  <button className="profil-edit-btn" onClick={() => handleEdit('username')}>
                    <img src="/pena.svg" alt="Edit" className="profil-edit-icon" />
                  </button>
                </div>
              </div>

              <div className="profil-field">
                <label className="profil-field-label">Email</label>
                <div className="profil-field-input-wrapper">
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    disabled={true}
                    className="profil-field-input"
                  />
                </div>
              </div>

              <div className="profil-field">
                <label className="profil-field-label">Kata Sandi</label>
                <div className="profil-field-input-wrapper">
                  <input
                    type={editField === 'password' ? 'text' : 'password'}
                    value={profile.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    disabled={editField !== 'password'}
                    className={`profil-field-input ${editField === 'password' ? 'editing' : ''}`}
                  />
                  <button className="profil-edit-btn" onClick={() => handleEdit('password')}>
                    <img src="/pena.svg" alt="Edit" className="profil-edit-icon" />
                  </button>
                </div>
              </div>
            </div>

            <button
              className="profil-simpan-btn"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Menyimpan...' : 'Simpan'}
            </button>

            {successMsg && (
              <p className="profil-success-msg">{successMsg}</p>
            )}
          </div>

<div className="profil-subscription-card">
  
  <img src="/Warning.svg" alt="Warning" className="profil-subscription-icon" />

  <div className="profil-subscription-content">
    <div className="profil-subscription-text">
      <h3>Saat ini anda belum berlangganan</h3>
      <p>Dapatkan Akses Tak Terbatas ke Ribuan Film dan Series Kesukaan Kamu!</p>
    </div>
    
    <button className="profil-subscription-btn">Mulai Berlangganan</button>
  </div>
</div>
        </div>
      </main>

      <div className="profil-watchlist-section">
        <MovieRow
          title="Daftar Saya"
          movies={watchlist}
          isVertical={true}
          seeAllLink="/daftar-saya"
        />
      </div>

      <Footer />
    </div>
  );
};

export default ProfilSaya;
