import React from "react";

import logo from '../images/logo.png'
import telegram from '../images/telegram (3).png'
import twitter from '../images/twitter (4).png'
import discord from '../images/discord.png'

import "../App.css";
function Footer() {
  return (
    <footer>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div className="header-logo">
            <img
            src={logo}
              alt="Logo"
              className="logo"
            />
            <p style={{ color: "white" }} className="title">
              Reboot
            </p>
          </div>
          <div >
           <a className="a" href="https://t.me/rebootBNB" target="_blank">
              <img style={{margin:"4px"}} width="27px" src={telegram} alt="" />
            </a>
            <a style={{ textDecoration: "none" }} href="">
              <img style={{margin:"4px"}} width="27px" src={twitter} alt="" />
            </a>
            <a style={{ textDecoration: "none" }} href="">
              <img style={{margin:"4px"}} width="27px" src={discord} alt="" />
            </a>
          </div>
        </div>

        <p className="footer-text">
          Disclaimer: $REBOOT is a community-driven project created to revive
          abandoned communities. Nothing presented on this website, in social
          media posts, or in related materials should be considered financial,
          legal, or investment advice. Cryptocurrency investments are inherently
          volatile and carry significant risk. By participating in $REBOOT, you
          acknowledge that you are doing so at your own discretion and risk.
          Past project history, token values, and community claims do not
          guarantee future performance. $REBOOT makes no promises of profits,
          utility, or future listings. The project is purely meme/community-driven,
          with liquidity locked for transparency and fairness. Always do your
          own research (DYOR) before making investment decisions.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
