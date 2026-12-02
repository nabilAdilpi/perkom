import { useState } from "react";
import {
  IkonPutar,
  IkonJam,
  IkonYoutube,
  IkonBagikan,
  ikonPerNama,
} from "./Ikon.jsx";

function Kolom({ data }) {
  const Ikon = ikonPerNama[data.ikon];
  return (
    <div className="video-kolom">
      <h3 className="video-kolom__judul">
        {Ikon && <Ikon className="video-kolom__ikon" />}
        {data.judul}
      </h3>
      <ul className="video-kolom__daftar">
        {data.butir.map((teks) => (
          <li key={teks}>{teks}</li>
        ))}
      </ul>
    </div>
  );
}

export default function VideoCard({ video }) {
  const [diputar, setDiputar] = useState(false);
  const [gambarGagal, setGambarGagal] = useState(false);
  const [pesanBagikan, setPesanBagikan] = useState("");

  const belumDiisi = video.idYoutube.startsWith("GANTI");
  const urlYoutube = `https://www.youtube.com/watch?v=${video.idYoutube}`;
  const urlEmbed = `https://www.youtube-nocookie.com/embed/${video.idYoutube}?autoplay=1&rel=0`;
  const urlGambar = `https://img.youtube.com/vi/${video.idYoutube}/hqdefault.jpg`;

  async function bagikan() {
    const data = { title: video.judul, url: urlYoutube };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(urlYoutube);
      setPesanBagikan("Tautan video disalin.");
    } catch (galat) {
      // Pengguna membatalkan dialog berbagi: tidak perlu pesan.
      if (galat?.name !== "AbortError") {
        setPesanBagikan("Tautan tidak bisa disalin. Salin dari tombol YouTube.");
      }
    }
    setTimeout(() => setPesanBagikan(""), 3000);
  }

  return (
    <article className={`video-kartu video-kartu--${video.nada}`}>
      <header className="video-kartu__kepala">
        <h2 className="video-kartu__judul">
          <IkonPutar className="video-kartu__ikon-judul" />
          {video.judul}
        </h2>
      </header>

      <div className="video-kartu__layar">
        {diputar ? (
          belumDiisi ? (
            <p className="video-kartu__catatan">
              ID video belum diisi. Buka <code>src/data/dataVideo.js</code> lalu
              ganti <code>idYoutube</code>.
            </p>
          ) : (
            <iframe
              src={urlEmbed}
              title={video.judul}
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              loading="lazy"
            />
          )
        ) : (
          <button
            type="button"
            className="video-kartu__sampul"
            onClick={() => setDiputar(true)}
            aria-label={`Putar video ${video.judul}`}
          >
            {!belumDiisi && !gambarGagal && (
              <img
                src={urlGambar}
                alt=""
                onError={() => setGambarGagal(true)}
              />
            )}
            <span className="video-kartu__tombol-putar">
              <IkonPutar />
            </span>
          </button>
        )}
      </div>

      <div className="video-kartu__isi">

        <div className="video-kartu__aksi">
          <button
            type="button"
            className="video-tombol video-tombol--utama"
            onClick={() => setDiputar(true)}
          >
            <IkonPutar /> Putar video
          </button>
          <a
            className="video-tombol video-tombol--garis"
            href={urlYoutube}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IkonYoutube /> Tonton di YouTube
          </a>
          <button
            type="button"
            className="video-tombol video-tombol--bagikan"
            onClick={bagikan}
          >
            <IkonBagikan /> Bagikan
          </button>
        </div>
        <p className="video-kartu__pesan" role="status">
          {pesanBagikan}
        </p>
      </div>
    </article>
  );
}
