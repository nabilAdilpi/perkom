import ScrollKeAtas from "../components/ScrollKeAtas.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import VideoCard from "../components/VideoCard.jsx";
import dataVideo from "../data/dataVideo.js";

export default function Video() {
  return (
    <>
      <section className="wadah bagian">
        <ScrollKeAtas />
        <Navbar />
        <h1 className="bagian__judul">Video pembahasan</h1>
        <p className="bagian__intro">
          Tonton penjelasan lengkap permutasi dan kombinasi. Jeda video setiap
          kali ada contoh soal, coba kerjakan sendiri, lalu cek di kalkulator.
        </p>
        <div className="kisi kisi--dua video-kisi">
          {dataVideo.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
