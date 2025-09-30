import React from "react";

function Claim() {
  return (
    <section className="claim-section">
      <div className="claim-header">
        <h2 className="partnerships-title">
         <span style={{fontSize:'30px'}}>From holders, for holders</span> 
          <br />Claim your fair share of <span>$REBOOT</span>.
        </h2>
        <p className="claim-subtitle">
          The claim process is built for fairness and transparency.
          Every step is handled with accuracy and care.
        </p>
      </div>

      <div className="claim-steps">
        <div className="claim-card">
          <h3>1. Send Old Tokens</h3>
          <p>
            Send your old project tokens to the official migration wallet:
            <br />
            <b>Migration Wallet Address: <br /> TO BE ANNOUNCED</b>
            <br />
            The address will only ever be published here and on
            <a className="a" href="https://t.me/rebootBNB" target="_blank"> @rebootBNB</a>

          </p>
        </div>

        <div className="claim-card">
          <h3>2. Verification</h3>
          <p>
            Each transaction is manually verified. Claims are calculated based
            on the USD value of your old tokens at the time liquidity was
            removed.
          </p>
        </div>

        <div className="claim-card">
          <h3>3. Fairdrop Distribution</h3>
          <p>
            Once verified, your equivalent value will be distributed in
            <b> $REBOOT</b> tokens directly to your wallet.
          </p>
        </div>
      </div>

      <div className="claim-extra">
        <div className="claim-card">
          <h3>Claim Window</h3>
          <ul>
            <li>Claims remain open for 90 days from launch.</li>
            <li>After 90 days, all unclaimed tokens will be burned.</li>
          </ul>
        </div>

        <div className="claim-card">
          <h3>Important Rules</h3>
          <ul>
            <li>
              Only send tokens to the official wallet posted here and{" "}
            <a className="a" href="https://t.me/rebootBNB" target="_blank"> @rebootBNB</a>
            </li>
            <li>Claims are manual. Allow time for verification and distribution.</li>
            <li>Keep some BNB for gas fees.</li>
            <li>
              $REBOOT admins will <b>never DM you first</b> or ask for private
              keys/payments.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Claim;
