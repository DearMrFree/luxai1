"use client";
import { useState, useEffect } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Gift, Users, DollarSign, Share2, Copy, Check, ArrowRight, Sparkles, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "14084010958";

const REWARD_TIERS = [
  {
    icon: "🌱",
    tier: "Bronze",
    referrals: "1 referral",
    reward: "$25",
    description: "Service credit on your next booking",
    color: "from-amber-700 to-amber-600",
    borderColor: "border-amber-600/30",
  },
  {
    icon: "⭐",
    tier: "Silver",
    referrals: "3 referrals",
    reward: "$100",
    description: "Credit + priority scheduling for 3 months",
    color: "from-gray-400 to-gray-300",
    borderColor: "border-gray-400/30",
  },
  {
    icon: "👑",
    tier: "Gold",
    referrals: "5+ referrals",
    reward: "$250+",
    description: "Major credit + VIP status + free seasonal service",
    color: "from-[#c8b970] to-[#a09040]",
    borderColor: "border-[#c8b970]/30",
  },
];

const SHARE_MESSAGE =
  "Hey! I've been using AI1 for landscaping and home services and they're amazing. Reliable, professional, and great prices. Use my referral link to get a free estimate: https://ai1.ventures?ref=";

function generateCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "AI1-";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export default function ReferPage() {
  const [referralCode, setReferralCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enrolled, setEnrolled] = useState(false);
  const [friendName, setFriendName] = useState("");
  const [friendPhone, setFriendPhone] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("ai1_referral_code");
    if (stored) {
      setReferralCode(stored);
      setEnrolled(true);
    }
  }, []);

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    const code = generateCode();
    setReferralCode(code);
    setEnrolled(true);
    localStorage.setItem("ai1_referral_code", code);
    localStorage.setItem("ai1_referral_name", name);
    localStorage.setItem("ai1_referral_email", email);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(`https://ai1.ventures?ref=${referralCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareViaWhatsApp = () => {
    const msg = SHARE_MESSAGE + referralCode;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const shareViaSMS = () => {
    const msg = SHARE_MESSAGE + referralCode;
    window.open(`sms:?body=${encodeURIComponent(msg)}`, "_blank");
  };

  const shareViaEmail = () => {
    const subject = "Check out AI1 — Best Home Services in the Bay Area!";
    const body = SHARE_MESSAGE + referralCode;
    window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, "_blank");
  };

  const sendDirectReferral = (e: React.FormEvent) => {
    e.preventDefault();
    const storedName = localStorage.getItem("ai1_referral_name") || "A friend";
    const msg = `Hi ${friendName}! ${storedName} thought you might appreciate AI1's services. We offer landscaping, home repairs, pressure washing, moving, and more — all through one trusted team.\n\nGet a free estimate: https://ai1.ventures?ref=${referralCode}\n\nOr reply to this message and I'll help you get started!`;
    const phone = friendPhone.replace(/\D/g, "");
    window.open(`https://wa.me/${phone.startsWith("1") ? phone : "1" + phone}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
    setFriendName("");
    setFriendPhone("");
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-[var(--background)]">
        {/* Hero */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-[var(--foreground)] to-[var(--card)]">
          <div className="container mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#c8b970]/10 border border-[#c8b970]/20 rounded-full mb-6">
              <Gift size={16} className="text-[#c8b970]" />
              <span className="text-sm font-medium text-[#c8b970]">AI1 Referral Program</span>
            </div>
            <h1 className="font-serif text-4xl lg:text-6xl text-white mb-4">
              Share AI1. <span className="text-[#c8b970]">Earn Rewards.</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Love our service? Refer friends and family to AI1 and earn service credits. The more you share, the more you save.
            </p>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-center font-serif text-3xl text-[var(--foreground)] mb-12">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { icon: <Share2 size={24} />, step: "1", title: "Share Your Link", desc: "Send your unique referral link to friends via WhatsApp, text, or email." },
                { icon: <Users size={24} />, step: "2", title: "They Book a Service", desc: "When your friend books and completes their first paid service with AI1." },
                { icon: <DollarSign size={24} />, step: "3", title: "You Both Earn", desc: "You get a service credit, and they get $15 off their first booking!" },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-16 h-16 mx-auto bg-[var(--muted)] rounded-2xl flex items-center justify-center text-[var(--primary)] mb-4">
                    {item.icon}
                  </div>
                  <div className="w-8 h-8 mx-auto -mt-6 mb-3 bg-[#c8b970] rounded-full flex items-center justify-center text-[#1a1a16] text-sm font-bold border-4 border-[var(--background)]">
                    {item.step}
                  </div>
                  <h3 className="font-serif text-lg text-[var(--foreground)] mb-2">{item.title}</h3>
                  <p className="text-sm text-[var(--muted-foreground)]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reward Tiers */}
        <section className="py-16 bg-[var(--card)]">
          <div className="container mx-auto px-6">
            <h2 className="text-center font-serif text-3xl text-[var(--foreground)] mb-4">Reward Tiers</h2>
            <p className="text-center text-sm text-[var(--muted-foreground)] mb-12 max-w-lg mx-auto">
              The more friends you refer, the bigger your rewards. Credits stack — use them on any AI1 service.
            </p>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {REWARD_TIERS.map((tier) => (
                <div
                  key={tier.tier}
                  className={`border ${tier.borderColor} rounded-2xl p-6 text-center bg-[var(--background)] hover:shadow-lg transition-shadow`}
                >
                  <span className="text-4xl mb-3 block">{tier.icon}</span>
                  <div className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${tier.color} mb-3`}>
                    {tier.tier}
                  </div>
                  <p className="text-sm text-[var(--muted-foreground)] mb-2">{tier.referrals}</p>
                  <p className="font-serif text-3xl text-[var(--foreground)] mb-2">{tier.reward}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{tier.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enrollment / Sharing */}
        <section className="py-16">
          <div className="container mx-auto px-6 max-w-2xl">
            {!enrolled ? (
              <>
                <h2 className="text-center font-serif text-3xl text-[var(--foreground)] mb-8">Join the Referral Program</h2>
                <form onSubmit={handleEnroll} className="space-y-4 max-w-md mx-auto">
                  <div>
                    <label className="block text-xs text-[var(--muted-foreground)] uppercase tracking-wider mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-[var(--muted)] border border-[var(--border)] text-[var(--foreground)] text-sm focus:outline-none focus:border-[var(--primary)] transition-colors"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--muted-foreground)] uppercase tracking-wider mb-1">Your Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-[var(--muted)] border border-[var(--border)] text-[var(--foreground)] text-sm focus:outline-none focus:border-[var(--primary)] transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-[var(--primary)] text-[var(--primary-foreground)] font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Gift size={16} />
                    Get My Referral Code
                  </button>
                </form>
              </>
            ) : (
              <>
                <h2 className="text-center font-serif text-3xl text-[var(--foreground)] mb-8">
                  Your Referral Code
                </h2>

                {/* Code Display */}
                <div className="bg-[var(--muted)] border border-[var(--border)] rounded-xl p-6 text-center mb-8">
                  <p className="text-xs text-[var(--muted-foreground)] uppercase tracking-wider mb-2">Your unique code</p>
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <span className="font-mono text-2xl font-bold text-[var(--primary)] tracking-wider">{referralCode}</span>
                    <button
                      onClick={copyCode}
                      className="p-2 bg-[var(--background)] border border-[var(--border)] rounded-lg hover:bg-[var(--card)] transition-colors"
                    >
                      {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} className="text-[var(--muted-foreground)]" />}
                    </button>
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Your link: <span className="text-[var(--foreground)] font-medium">ai1.ventures?ref={referralCode}</span>
                  </p>
                </div>

                {/* Share Buttons */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                  <button
                    onClick={shareViaWhatsApp}
                    className="flex flex-col items-center gap-2 p-4 bg-[#25D366]/10 border border-[#25D366]/20 rounded-xl hover:bg-[#25D366]/20 transition-colors"
                  >
                    <MessageCircle size={24} className="text-[#25D366]" />
                    <span className="text-xs text-[#25D366] font-medium">WhatsApp</span>
                  </button>
                  <button
                    onClick={shareViaSMS}
                    className="flex flex-col items-center gap-2 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl hover:bg-blue-500/20 transition-colors"
                  >
                    <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span className="text-xs text-blue-400 font-medium">Text/SMS</span>
                  </button>
                  <button
                    onClick={shareViaEmail}
                    className="flex flex-col items-center gap-2 p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl hover:bg-purple-500/20 transition-colors"
                  >
                    <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-xs text-purple-400 font-medium">Email</span>
                  </button>
                </div>

                {/* Direct Referral */}
                <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6">
                  <h3 className="font-serif text-lg text-[var(--foreground)] mb-1 flex items-center gap-2">
                    <Sparkles size={16} className="text-[#c8b970]" />
                    Send a Direct Referral
                  </h3>
                  <p className="text-xs text-[var(--muted-foreground)] mb-4">
                    Enter your friend&apos;s info and we&apos;ll send them a personalized invite via WhatsApp.
                  </p>
                  <form onSubmit={sendDirectReferral} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={friendName}
                        onChange={(e) => setFriendName(e.target.value)}
                        className="px-3 py-2.5 bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] text-sm focus:outline-none focus:border-[var(--primary)] transition-colors"
                        placeholder="Friend's name"
                      />
                      <input
                        type="tel"
                        required
                        value={friendPhone}
                        onChange={(e) => setFriendPhone(e.target.value)}
                        className="px-3 py-2.5 bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] text-sm focus:outline-none focus:border-[var(--primary)] transition-colors"
                        placeholder="Their phone number"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#25D366] text-white text-sm font-medium hover:bg-[#1da851] transition-colors flex items-center justify-center gap-2 rounded-lg"
                    >
                      <MessageCircle size={14} />
                      {sent ? "Sent! 🎉" : "Send WhatsApp Invite"}
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-[var(--card)]">
          <div className="container mx-auto px-6 max-w-2xl">
            <h2 className="text-center font-serif text-3xl text-[var(--foreground)] mb-8">Referral FAQ</h2>
            <div className="space-y-4">
              {[
                {
                  q: "When do I get my reward?",
                  a: "Credits are applied to your account within 48 hours after your referral's first paid service is completed.",
                },
                {
                  q: "Is there a limit to how many people I can refer?",
                  a: "No limit! Refer as many friends as you like. Your rewards stack and never expire.",
                },
                {
                  q: "What does my friend get?",
                  a: "Your friend gets $15 off their first service with AI1 — automatically applied when they use your referral link.",
                },
                {
                  q: "Can I use credits on any service?",
                  a: "Yes! Credits work on any AI1 service — landscaping, moving, pressure washing, repairs, and more.",
                },
              ].map((item, i) => (
                <div key={i} className="bg-[var(--background)] border border-[var(--border)] p-5">
                  <h3 className="font-medium text-[var(--foreground)] text-sm mb-1">{item.q}</h3>
                  <p className="text-sm text-[var(--muted-foreground)]">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16">
          <div className="container mx-auto px-6 text-center">
            <h2 className="font-serif text-3xl text-[var(--foreground)] mb-4">Ready to Start Earning?</h2>
            <p className="text-[var(--muted-foreground)] mb-6">Join the referral program and start sharing today.</p>
            {!enrolled ? (
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); window.scrollTo({ top: document.querySelector("form")?.offsetTop || 0, behavior: "smooth" }); }}
                className="inline-flex items-center gap-2 px-8 py-3 bg-[var(--primary)] text-[var(--primary-foreground)] font-medium hover:opacity-90 transition-opacity"
              >
                <Gift size={16} />
                Join Now
                <ArrowRight size={16} />
              </a>
            ) : (
              <button
                onClick={shareViaWhatsApp}
                className="inline-flex items-center gap-2 px-8 py-3 bg-[#25D366] text-white font-medium hover:bg-[#1da851] transition-colors"
              >
                <MessageCircle size={16} />
                Share via WhatsApp
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
