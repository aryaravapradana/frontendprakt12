
import Image from 'next/image';

export default function Home() {
  return (
    <>
      <div className="bg-animation"></div>
      <div className="container">
        <header>
          <div className="profile-header">
            <Image src="/image/profile.png" alt="Foto Arya Rava Pradana" className="profile-picture" width={150} height={150} />
            <div className="header-text">
              <h1>ARYA RAVA PRADANA</h1>
              <div className="contact-info">
                <p><a href="mailto:aryarava4106@gmail.com">aryarava4106@gmail.com</a></p>
                <p>+62 895 6157 61575</p>
                <p><a href="https://www.linkedin.com/in/aryaravapradana" target="_blank">linkedin.com/in/aryaravapradana</a></p>
              </div>
            </div>
          </div>
        </header>

        <main>
          <section id="summary" className="card">
            <h2>PROFILE</h2>
            <p>Saya adalah mahasiswa Teknik Informatika yang antusias di bidang teknologi dan pengembangan perangkat lunak, terbiasa berpikir logis dan bekerja efektif di bawah tekanan maupun dalam tim. Saat ini saya fokus mengasah keterampilan dan pengalaman agar siap berkontribusi di dunia kerja profesional.</p>
          </section>

          <section id="education" className="card">
            <h2>EDUKASI</h2>
            <h3>Universitas Tarumanagara</h3>
            <p className="sub-heading">Teknik Informatika | Agustus 2024 - Sekarang</p>
            <h4>Skill yang Relevan:</h4>
            <div className="skills-grid">
              <span>Statistics</span> <span>Calculus</span> <span>Database Design & Management</span> <span>Big Data</span> <span>IT Trends and Ethics</span> <span>Algorithms</span> <span>Data Structures</span> <span>Numerical Method</span> <span>Fullstack Programming</span>
            </div>
          </section>
          
          <section id="projects" className="card">
            <h2>PROYEK</h2>
            <div className="project-item">
              <div className="project-content">
                <h3>REST COUNTRIES API CLONE</h3>
                <ul>
                  <li>Mendesain dan mengimplementasikan API menggunakan Node.js untuk meniru layanan REST Countries, mencakup data negara seperti nama, kode, mata uang, populasi, dan wilayah.</li>
                  <li>Menerapkan konsep dasar RESTful routing untuk berbagai endpoint seperti pencarian negara berdasarkan nama, filter berdasarkan wilayah atau mata uang, serta detail negara tertentu.</li>
                </ul>
                <a href="https://github.com/akmals06/RESTCountries" className="btn-github" target="_blank">Lihat Repositori</a>
              </div>
            </div>
            <div className="project-item">
              <div className="project-content">
                <h3>E-COMMERCE CLONE</h3>
                <ul>
                  <li>Membangun proyek web e-commerce fullstack menggunakan Laravel, lengkap dengan fitur otentikasi pengguna, pencarian produk, keranjang belanja, sistem pembayaran, dan perpesanan antar pengguna.</li>
                  <li>Mengintegrasikan frontend dan backend secara langsung melalui Blade templating, serta memastikan interaksi pengguna yang responsif dan intuitif.</li>
                </ul>
                <a href="https://github.com/aryaravapradana/uasbackend" className="btn-github" target="_blank">Lihat Repositori</a>
              </div>
            </div>
            <div className="project-item">
              <div className="project-content">
                <h3>CARDIOVASCULAR DISEASE (CVD) ANALYSIS TOOL</h3>
                <ul>
                  <li>Membangun aplikasi web fullstack menggunakan Flask untuk melakukan diagnosis penyakit kardiovaskular.</li>
                  <li>Mengimplementasikan metode forward chaining sebagai basis sistem pakar untuk menghitung persentase risiko.</li>
                  <li>Merancang antarmuka interaktif dengan hasil diagnosis dalam bentuk visual (grafik/sirkular chart).</li>
                </ul>
                <a href="https://github.com/aryaravapradana/uascompu" className="btn-github" target="_blank">Lihat Repositori</a>
              </div>
            </div>
          </section>

          <section id="experience" className="card">
            <h2>PENGALAMAN</h2>
            <div className="experience-item">
              <h3>Badan Eksekutif Mahasiswa FTI Universitas Tarumanagara (BEM FTI UNTAR)</h3>
              <p className="sub-heading">Departemen Akademik | November 2024 - Sekarang</p>
              <ul>
                <li>Menyelenggarakan program "Tentier" untuk membantu mahasiswa mempersiapkan UTS dan UAS.</li>
                <li>Mengelola kompetisi yang diikuti tim dari UCCD, meliputi koordinasi pelatihan, dukungan teknis, hingga pendanaan.</li>
                <li>Memfasilitasi "Ruang Suara", sebuah platform untuk menampung dan menindaklanjuti aspirasi mahasiswa.</li>
              </ul>
            </div>
            <div className="image-slider">
              <div className="image-track">
                <Image src="/image/4.png" alt="Foto 4" width={400} height={225} />
                <Image src="/image/5.png" alt="Foto 5" width={400} height={225} />
                <Image src="/image/6.png" alt="Foto 6" width={400} height={225} />
                <Image src="/image/7.png" alt="Foto 7" width={400} height={225} />
                <Image src="/image/8.png" alt="Foto 8" width={400} height={225} />
                <Image src="/image/9.png" alt="Foto 9" width={400} height={225} />

                <Image src="/image/4.png" alt="Foto 4" width={400} height={225} />
                <Image src="/image/5.png" alt="Foto 5" width={400} height={225} />
                <Image src="/image/6.png" alt="Foto 6" width={400} height={225} />
                <Image src="/image/7.png" alt="Foto 7" width={400} height={225} />
                <Image src="/image/8.png" alt="Foto 8" width={400} height={225} />
                <Image src="/image/9.png" alt="Foto 9" width={400} height={225} />
              </div>
            </div>
          </section>
        </main>

        <footer>
          <p>front end, pertemuan 12.</p>
        </footer>
      </div>
    </>
  );
}
