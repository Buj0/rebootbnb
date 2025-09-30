import logoVideo from "../assets/logo.webm";
import Example from "../components/Example";
import { Link } from "react-router-dom";

import "../App.css";
import MarqueeComponent from "../components/MarqueeComponent";
export default function Home() {
  return (
    <>
      <section className="section-1-div">
        <div className="section-1-left">
          <p className="section-1-title">
            FROM HOLDERS <br />
            FOR HOLDERS
          </p>
          <p className="subtitle-sct1">The Meme-Coin Base on BNB Chain</p>
          <a href="" style={{ textDecoration: "none", padding: 0, margin: 0 }}>
            <div className="reboot-live-div">
              <p style={{ padding: "5px 4px 5px 10px" }}>
                $REBOOT trading is live. ➔
              </p>
            </div>
          </a>
        </div>

        <video
          className="logo-sct1"
          autoPlay
          loop
          muted // ky është kyçi për autoplay në mobile
          playsInline // iOS nuk e lejon fullscreen autoplay pa këtë
          preload="auto"
        >
          <source src={logoVideo} type="video/webm" />
          Your browser does not support the video tag.
        </video>
      </section>

      <section
        style={{ marginBottom: "-400px", marginTop: "100px" }}
        className="loading-sct"
      >
        <div
          style={{ margin: 0, marginTop: "-50px", marginBottom: "-300px" }}
          className="container"
        >
          <div style={{ margin: 0 }} className="skill-box">
            <div className="percentage-div">
              <div className="div-scroll">
                <span className="title">250K</span>
                <div className="indicator">
                  <span className="span1"></span>
                  <span className="span1"></span>
                  <span className="span1"></span>
                </div>
              </div>

              <div className="div-scroll">
                <span className="title">1M</span>
                <div className="indicator">
                  <span className="span1"></span>
                  <span className="span1"></span>
                  <span className="span1"></span>
                </div>
              </div>

              <div className="div-scroll">
                <span className="title">10M</span>
                <div className="indicator">
                  <span className="span1"></span>
                  <span className="span1"></span>
                  <span className="span1"></span>
                </div>
              </div>
            </div>
            <div style={{ marginTop: 0 }} className="skill-bar">
              <span className="skill-per html">
                <span className="tooltip"></span>
              </span>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <p
              style={{
                display: "flex",
                justifyContent: "center",
                letterSpacing: "5px",
                fontFamily:
                  "'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif",
                position: "absolute",
                top: "112px",
                fontSize: "10px",
              }}
            >
              MARKET CAP
            </p>
          </div>
        </div>
      </section>

      {/* <Example/> */}
      <MarqueeComponent />

      <section
        className="section-roadmap"
        style={{ marginTop: "100px", marginBottom: "-110px" }}
      >
        <div className="phases-container">
          <div>
            <a className="a" href="/faq">
              <div className="phase">
                <p className="phase-title">FAQ</p>
              </div>
            </a>

            <div className="phase">
              <p className="phase-title">How It Works</p>
            </div>
          </div>

          <div className="phase-content2">
            <a className="a" href="/partnerships">
              <div className="phase">
                <p className="phase-title">Partnerships</p>
              </div>
            </a>
            <div className="phase">
              <p className="phase-title">Transparency</p>
            </div>
          </div>

          <div className="phase-content2">
            <a className="a" href="https://t.me/rebootBNB" target="_blank">
              <div className="phase">
                <p className="phase-title">Community</p>
              </div>
            </a>
            <a className="a" href="/need-help">
              <div className="phase">
                <p className="phase-title">Need Help?</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <style>{`
        .sct1-btn-style2 {
          letter-spacing: 8px;
          background: linear-gradient(
            90deg,
            rgb(17, 190, 190) 40%,
            rgb(156, 74, 255) 100%
          );
        }
      `}</style>

      {/* <script src="https://code.jquery.com/jquery-3.3.1.min.js"></script> */}
      {/* <script src="jquery.scrollie.min.js"></script> */}
      <script src="script.js"></script>
      <script src="./counter.js"></script>
    </>
  );
}

function toggleMenu() {
  const burger = document.querySelector(".burger");
  const mobileMenu = document.getElementById("mobileMenu");

  mobileMenu.classList.toggle("open");
  burger.classList.toggle("active");
}
