
import { useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';
import ChillLogo from '../ChillLogo/ChillLogo';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className={`${styles.navbar} w-full fixed top-0 left-0 z-50`}>
      <div className={styles.navContent}>
        <div className={styles.leftSection}>
          <Link href="/">
            <ChillLogo size="small" />
          </Link>
          
          <ul className={styles.menu}>
            <li><a href="#" className={styles.menuLink}>Series</a></li>
            <li><a href="#" className={styles.menuLink}>Film</a></li>
            <li><Link href="/daftar-saya" className={styles.menuLink}>Daftar Saya</Link></li>
          </ul>
        </div>

        <div className={styles.rightSection}>
          <div 
            className={styles.avatarContainer}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <img src="/avatar.png" alt="Profile" className={styles.avatar} />
            <span className={styles.dropdownArrow}>
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </span>
          </div>

          {isDropdownOpen && (
            <div className={styles.dropdown}>
              <Link href="/profil" className={styles.dropdownItem}>
                <img src="/akun.png" alt="Profil" className={styles.dropdownIcon} />
                Profil Saya
              </Link>
              <a href="#" className={styles.dropdownItem}>
                <img src="/star.png" alt="Premium" className={styles.dropdownIcon} />
                Ubah Premium
              </a>
              <Link href="/login" className={styles.dropdownItem}>
                <img src="/keluar.png" alt="Keluar" className={styles.dropdownIcon} />
                Keluar
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
