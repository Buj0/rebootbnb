import { Link } from "lucide-react";
import React from "react";

const NeedHelp = () => {
  return (
    <section className="need-help">
      <div className="container">
        <h2 className="partnerships-title">Need Help?</h2>
        <p className="intro">
          We want every holder, partner, and community member to feel supported. 
          $REBOOT is fully community-driven, so we provide clear and verified 
          channels for all types of assistance.
        </p>

        <div className="help-section">
          <h3>📩 General Support & Claims</h3>
          <p>
            For migration or claim support, contact our official support account on Telegram: <br />
            <strong>👉 <a className="a" href="https://t.me/RebootCommunitySupport" target="_blank">@RebootCommunitySupport</a></strong>
          </p>
          <p className="note">
            This account is the only verified contact for claim or migration questions. 
            It is not a group or channel, but a direct support account.
          </p>
        </div>

        <div className="help-section">
          <h3>🤝 Partnerships & Integrations</h3>
          <p>
            If you are a developer, administrator, or community takeover lead with 
            access to project liquidity and want to integrate into $REBOOT, reach out directly here: <br />
            <strong>👉 <a className="a" href="https://t.me/userfrip" target="_blank">@userfrip</a></strong>
          </p>
        </div>

        <div className="help-section">
          <h3>📢 Announcements</h3>
          <p>
            All official updates, including wallet addresses and migration details, 
            will only be published on our announcement channel: <br />
            <strong>👉 <a className="a" href="https://t.me/rebootBNB" target="_blank">@rebootBNB</a></strong>

          </p>
        </div>

        <div className="help-section warning">
          <h3>⚠️ Important Notice</h3>
          <ul>
            <li>$REBOOT administrators will never DM you first.</li>
            <li>We will never ask for your private keys, seed phrases, or passwords.</li>
            <li>We will never request payments for support.</li>
            <li>
              Claims are manual only — holders must send old tokens to the official migration 
              wallet and wait for their fairdrop.
            </li>
            <li>
              Migration and claim wallet addresses will be posted only on the official 
              website and announcement channel @rebootBNB.
            </li>
            <li>Ignore unsolicited links or accounts claiming to be $REBOOT staff.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default NeedHelp;
