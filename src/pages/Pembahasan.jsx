import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ScrollKeAtas from "../components/ScrollKeAtas.jsx";

export default function Pembahasan() {
    return (
        <>
            <ScrollKeAtas />
            <Navbar />
            <section className="bagian wadah" aria-labelledby="judul-dua-cara">
                <h2 id="judul-dua-cara" className="bagian__judul">
                    Video pembahasan
                </h2>
                <p className="bagian__intro">
                    Pelajari konsep logika proposisi melalui video penjelasan yang jelas dan interaktif
                </p>
                <iframe
                    width="560"
                    height="315"
                    src="https://youtu.be/5gzk2ihAMTI?si=IxYuq0RlEPdb931F"
                    title="YouTube video player"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen>
                </iframe>
            </section>
            <Footer />
        </>
    )
}