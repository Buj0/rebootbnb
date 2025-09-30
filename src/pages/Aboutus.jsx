import React from "react";

import "../App.css";
function Aboutus() {
  return (
    <section className="aboutus-sct" id="aboutus">
      <p className="aboutus-title">About Us</p>
      <p className="aboutus-subtitle">A Meme-Coin on BNB Chain</p>
      <div className="aboutus-content">
        <div className="aboutus-div1">
          <p className="au-reboot-explaination">
            $REBOOT is a meme-coin built on the BNB Chain with a simple
            approach: fixed supply, straightforward tokenomics, and a
            permanently burned liquidity pool. It’s designed to stay lightweight
            and transparent, letting the community drive its culture.
          </p>
        </div>

        <div className="aboutus-div2">
          <div className="aboutus-div2-nested">
            <p className="nested-title">A Clean Start</p>
            <p className="nested-text">
              Launched with a clear structure and no hidden mechanics, $REBOOT
              avoids unnecessary features or promises. The token’s liquidity is
              permanently burned from day one, which keeps the foundation stable
              and prevents future interference with the pool.
            </p>
          </div>
          <div className="aboutus-div2-nested">
            <p className="nested-title">Community at the Core</p>
            <p className="nested-text">
              $REBOOT leaves room for the community to shape its identity — the
              memes, the stories, the movement. The contract and supply stay
              fixed; everything that grows on top comes from the holders.{" "}
            </p>
            {/* <ul className="nested-text-ul">
              <li>Securing remaining liquidity and protecting its value.</li>
              <li>
                Migrating abandoned tokens into $REBOOT through fair,
                USD-equivalent conversions.
              </li>
              <li>
                Manually airdropping $REBOOT tokens to verified holders,
                ensuring that those still active receive their share.
              </li>
              <li>
                Locking liquidity for 365 days to guarantee trust and
                transparency from day one.
              </li>
            </ul> */}
          </div>

          <div className="aboutus-div2-nested">
            <p className="nested-title">Open to Collaboration</p>
            <p className="nested-text">
              While $REBOOT began with liquidity provided by <br />{" "}
              <b>Cartel DAO</b> and
              <b> GamingShiba V2</b>, it isn’t limited to those origins.
              Projects that want to integrate their liquidity or migrate their
              holders into $REBOOT’s framework can reach out to discuss
              potential collaboration.
            </p>
          </div>

          <div className="aboutus-div2-nested">
            <p className="nested-title">Our Focus</p>
            <ul className="nested-text-ul">
              <li>
                <b>Clean Token Structure:</b> A straightforward meme-coin with fixed
                supply and no complex mechanics.
              </li>
              <li>
               <b>Permanent LP Burn:</b> Liquidity burned from day one to keep the
                foundation untouched.
              </li>
              <li>
                <b>Community Culture First:</b> The memes, stories, and momentum belong
                entirely to the holders.
              </li>
              <li>
               <b>Room to Build:</b> Open to meaningful integrations or liquidity
                migrations from other projects that meet the criteria.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Aboutus;
