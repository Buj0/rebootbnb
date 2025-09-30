import react from "react";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
const faqData = [
  {
    category: "General",
    items: [
      {
        q: "What is $REBOOT?",
        a: "$REBOOT is a community-driven project created to revive and protect abandoned communities. It consolidates liquidity from abandoned projects, recalculates holder balances in USD-equivalent value, and distributes new $REBOOT tokens fairly and transparently."
      },
      {
        q: "Why was $REBOOT created?",
        a: "To give holders of abandoned or struggling projects a second chance. Instead of being left with worthless tokens, they can claim value through a fairdrop process."
      },
      {
        q: "Who created $REBOOT?",
        a: "$REBOOT was initiated by community members, not past developers. It is built by holders, for holders, with no false promises or hidden agendas."
      },
      {
        q: "Is $REBOOT a meme or utility project?",
        a: "$REBOOT is primarily meme/community-driven. Its mission is to act as a hub for abandoned projects, with transparency and fairness at its core."
      }
    ]
  },
  {
    category: "Liquidity",
    items: [
      {
        q: "What happens to liquidity after launch?",
        a: "From the moment $REBOOT migrates onto PancakeSwap via Four.meme, liquidity is permanently burned. Nobody, including administrators, can withdraw or tamper with it."
      },
      {
        q: "Can liquidity be added later?",
        a: "Yes. The community or partners can add liquidity at any time. New liquidity pairs can also be burned or locked to maintain transparency."
      },
      {
        q: "Why is burning liquidity important?",
        a: "Burning LP ensures that no individual has control over funds. It provides holders with confidence that the project cannot rug or drain liquidity."
      }
    ]
  },
  {
    category: "Migration & Claims",
    items: [
      {
        q: "How are claims calculated?",
        a: "Claims are based on the USD-equivalent value of old tokens at the moment liquidity was removed, not raw token amounts."
      },
      {
        q: "How do I claim my $REBOOT tokens?",
        a: "1. Send your old tokens to the official $REBOOT migration wallet (posted only on the official site and @rebootBNB).\n2. Each transaction is manually verified.\n3. Once confirmed, you receive a fairdrop of $REBOOT tokens."
      },
      {
        q: "Why is the process manual instead of automated?",
        a: "Manual claims ensure accuracy, prevent manipulation, and avoid risks associated with third-party claim apps or bots."
      },
      {
        q: "What is the claim window?",
        a: "Claims remain open for 90 days."
      },
      {
        q: "What happens to unclaimed tokens?",
        a: "Unclaimed tokens are burned after 90 days, except ~1% reserved for late claimants or reactivated wallets (locked for 180 days)."
      },
      {
        q: "Can I claim after the 90-day window?",
        a: "Only if you are eligible under the ~1% reserve. Otherwise, tokens are burned permanently."
      },
      {
        q: "What if I no longer have my old tokens?",
        a: "Without the old tokens, you cannot claim. Sending them to the migration wallet is the only way to verify eligibility."
      },
      {
        q: "Do I need BNB to claim?",
        a: "Yes. You’ll need a small amount of BNB in your wallet to cover gas fees."
      },
      {
        q: "When will I receive my $REBOOT after sending old tokens?",
        a: "Distribution is manual, so please allow time. Claims are processed in order, and updates will be posted on @rebootBNB."
      },
      {
        q: "What if I send tokens to the wrong address?",
        a: "Tokens sent to any address other than the official migration wallet cannot be recovered. Always double-check."
      }
    ]
  },
  {
    category: "Partnerships",
    items: [
      {
        q: "Can other projects join $REBOOT?",
        a: "Yes. $REBOOT is open to partnerships with abandoned or struggling projects that have verifiable liquidity and active holders."
      },
      {
        q: "What are the requirements for partnership?",
        a: "The project developer, community takeover lead, or administrator must have direct access to the project’s liquidity. Without liquidity access, a partnership is not possible."
      },
      {
        q: "How does a partnership reboot work?",
        a: "Liquidity is integrated → holder balances are verified → holders send old tokens → manual fairdrop of $REBOOT tokens."
      },
      {
        q: "Can communities add liquidity themselves?",
        a: "Yes. Project devs or communities can directly add liquidity into $REBOOT and burn it, then proceed with migration."
      }
    ]
  },
  {
    category: "Safety & Transparency",
    items: [
      {
        q: "Is $REBOOT audited?",
        a: "$REBOOT runs on Four.meme contracts, which are widely used and backed by Binance Academy resources. While individual custom contracts cannot be modified, their security track record is public."
      },
      {
        q: "Who controls $REBOOT?",
        a: "No one controls liquidity (it’s burned). The project is run by its community, with administrators handling migration logistics only."
      },
      {
        q: "Can admins access or withdraw liquidity?",
        a: "No. Once burned, liquidity is unrecoverable and untouchable."
      },
      {
        q: "How do I avoid scams?",
        a: "Always check the official website and @rebootBNB announcement channel. $REBOOT admins will never DM you first, ask for private keys, or request payments."
      },
      {
        q: "How do I verify the migration address?",
        a: "It will only be published on the official $REBOOT website and the @rebootBNB channel. Never trust any other source."
      }
    ]
  },
  {
    category: "Everyday Holder Questions",
    items: [
      {
        q: "Do I need to buy more $REBOOT to claim?",
        a: "No. Claims are based on your existing value from old projects. Buying more is optional."
      },
      {
        q: "What if I only have a small amount of old tokens?",
        a: "You can still claim. Every holder is treated fairly, based on value."
      },
      {
        q: "What happens after all claims are finished?",
        a: "After 90 days, unclaimed tokens are burned, supply tightens, and focus shifts fully to partnerships and growth."
      },
      {
        q: "Will $REBOOT get listed on exchanges?",
        a: "$REBOOT is meme/community-driven, so no exchange promises are made. With community growth, listings may naturally follow."
      },
      {
        q: "Can multiple projects migrate into $REBOOT?",
        a: "Yes. Each new partnership is handled separately, with its own migration wallet, claim window, and proof of fairness."
      }
    ]
  },
  {
    category: "Community",
    items: [
      {
        q: "Where can I get support?",
        a: "For claim help, contact @RebootCommunitySupport."
      },
      {
        q: "Where can I follow announcements?",
        a: "All official updates are posted on @rebootBNB."
      },
      {
        q: "Who do I contact for partnerships?",
        a: "Reach out to @userfrip on Telegram."
      },
      {
        q: "Is there a community chat?",
        a: "Yes. A community group will be launched after stabilization to connect all holders."
      }
    ]
  }
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <h2 className="aboutus-title">Frequently Asked Questions</h2>

        {faqData.map((section, sIdx) => (
          <div key={sIdx} className="faq-category">
            <h3 className="faq-category-title">{section.category}</h3>
            {section.items.map((item, i) => {
              const index = `${sIdx}-${i}`;
              const isOpen = openIndex === index;

              return (
                <div key={i} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <button
                    className="faq-question"
                    onClick={() => toggle(index)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`faq-icon ${isOpen ? "rotated" : ""}`}
                    />
                  </button>
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faq;
