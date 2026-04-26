"use client";
import { useState, useEffect } from "react";
import { Star, ExternalLink, MessageSquare } from "lucide-react";

const YELP_URL = "https://www.yelp.com/biz/lux-services-bay-area-san-jose";

const yelpReviews = [
  {
    name: "Sarah M.",
    rating: 5,
    date: "March 2026",
    text: "Amazing experience from start to finish! The crew showed up on time, handled everything with care, and even helped rearrange furniture at the new place. Highly recommend for anyone needing reliable moving and landscaping services in the Bay Area.",
    service: "Moving Service",
  },
  {
    name: "David L.",
    rating: 5,
    date: "February 2026",
    text: "Lux Services transformed our backyard into something out of a magazine. Professional, punctual, and the attention to detail was incredible. The landscaping team really knew their stuff and worked with our budget perfectly.",
    service: "Landscaping",
  },
  {
    name: "Jennifer K.",
    rating: 5,
    date: "January 2026",
    text: "Used them for gutter cleaning and pressure washing. They were thorough, professional, and left everything spotless. Fair pricing too. Already booked them for quarterly maintenance. Best service in San Jose!",
    service: "Gutter & Pressure Washing",
  },
  {
    name: "Marcus T.",
    rating: 5,
    date: "December 2025",
    text: "These guys are the real deal. Helped us with a complete property turnover for our rental. Hauling, landscaping, pressure washing — all done in one day. Our tenants were blown away. Will definitely use again.",
    service: "Property Turnover",
  },
  {
    name: "Angela R.",
    rating: 5,
    date: "November 2025",
    text: "I've tried multiple landscaping companies in the area and Lux Services is by far the best. They actually listen to what you want and deliver beyond expectations. Our curb appeal has never looked better.",
    service: "Landscaping",
  },
];

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= rating
              ? "text-[#FF1A1A] fill-[#FF1A1A]"
              : "text-gray-300"
          }
        />
      ))}
    </div>
  );
}

export function YelpSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % yelpReviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  return (
    <section id="reviews" className="py-24 bg-[var(--card)]">
      <div className="container mx-auto px-6">
        {/* Header with Yelp branding */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF1A1A]/10 border border-[#FF1A1A]/20 rounded-full mb-6">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#FF1A1A">
              <path d="M12.271 7.124c-.752-1.476-1.563-2.873-2.428-4.208-.424-.654-1.135-.944-1.827-.748-.731.207-1.264.862-1.335 1.641-.133 1.456.137 3.65.807 6.533.086.368.344.666.695.802.352.136.746.094 1.063-.113l3.71-2.423c.376-.246.577-.653.543-1.1-.033-.446-.296-.818-.696-1.004l-.532.62zm-.532-.62c-.752-1.476-1.563-2.873-2.428-4.208"/>
              <path d="M5.26 11.683c-1.24-.638-2.37-1.097-3.372-1.37-.49-.133-1.042.04-1.405.44-.384.422-.49 1.016-.275 1.55.402.998 1.447 2.424 3.117 4.249.214.234.532.362.858.347.326-.015.63-.168.82-.413l2.234-2.878c.226-.291.282-.676.151-1.04-.13-.363-.424-.627-.786-.726l-.11.56-.14-.58-.312-.053-.037.003.067-.002c-.314-.054-.622-.07-.81-.087z"/>
              <path d="M6.46 18.282c-.734 1.14-1.286 2.247-1.646 3.299-.176.513-.034 1.074.362 1.433.418.379 1.017.467 1.526.224.952-.455 2.265-1.52 3.917-3.178.212-.213.318-.505.287-.79-.031-.285-.178-.54-.398-.689l-2.586-1.756c-.262-.178-.592-.222-.893-.12-.3.102-.526.34-.588.643l.528.162-.449.353-.06.419z"/>
              <path d="M14.93 17.886c.117 1.364.415 2.577.886 3.616.23.507.745.82 1.312.798.6-.024 1.11-.388 1.298-.927.35-1.005.451-2.666.303-4.954-.019-.293-.164-.563-.393-.73-.229-.167-.52-.221-.786-.146l-3.134.874c-.316.088-.56.332-.66.66-.1.328-.038.68.191.936l.447-.371.536.244z"/>
              <path d="M17.202 12.382c1.33-.408 2.44-.942 3.31-1.592.424-.317.58-.872.398-1.414-.192-.572-.705-.965-1.306-1.001-1.122-.067-2.794.274-4.991 1.018-.281.095-.502.303-.598.563-.095.26-.06.55.096.783l1.834 2.732c.186.277.496.443.839.45.342.005.657-.15.853-.42l-.327-.447-.108-.672z"/>
            </svg>
            <span className="text-sm font-semibold text-[#FF1A1A]">Featured on Yelp</span>
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl text-[var(--foreground)]">
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <StarRating rating={5} size={20} />
            <span className="text-lg font-semibold text-[var(--foreground)]">5.0</span>
            <span className="text-[var(--muted-foreground)]">on Yelp</span>
          </div>
        </div>

        {/* Featured Review (Large) */}
        <div className="max-w-3xl mx-auto mb-12">
          <div
            className="bg-[var(--background)] border border-[var(--border)] p-8 md:p-10 relative"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="absolute top-6 right-6">
              <svg className="w-6 h-6 opacity-20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.271 7.124c-.752-1.476-1.563-2.873-2.428-4.208-.424-.654-1.135-.944-1.827-.748-.731.207-1.264.862-1.335 1.641-.133 1.456.137 3.65.807 6.533.086.368.344.666.695.802.352.136.746.094 1.063-.113l3.71-2.423c.376-.246.577-.653.543-1.1-.033-.446-.296-.818-.696-1.004l-.532.62z" />
              </svg>
            </div>
            <StarRating rating={yelpReviews[activeIndex].rating} />
            <p className="font-serif text-xl lg:text-2xl text-[var(--foreground)] leading-relaxed mt-6 italic">
              &ldquo;{yelpReviews[activeIndex].text}&rdquo;
            </p>
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FF1A1A] text-white flex items-center justify-center font-bold text-sm rounded">
                  {yelpReviews[activeIndex].name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-[var(--foreground)]">
                    {yelpReviews[activeIndex].name}
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {yelpReviews[activeIndex].service} • {yelpReviews[activeIndex].date}
                  </p>
                </div>
              </div>
              <span className="text-xs text-[var(--muted-foreground)] bg-[var(--muted)] px-3 py-1 rounded-full hidden sm:block">
                via Yelp
              </span>
            </div>

            {/* Dots navigation */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {yelpReviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setActiveIndex(i); setIsAutoPlaying(false); }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === activeIndex
                      ? "bg-[#FF1A1A] w-6"
                      : "bg-[var(--border)] hover:bg-[var(--muted-foreground)]"
                  }`}
                  aria-label={`View review ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Review Grid (3 smaller cards) */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {yelpReviews.slice(0, 3).map((review, i) => (
            <div
              key={i}
              className="bg-[var(--background)] border border-[var(--border)] p-6 hover:border-[#FF1A1A]/30 transition-colors cursor-pointer"
              onClick={() => { setActiveIndex(i); setIsAutoPlaying(false); }}
            >
              <StarRating rating={review.rating} size={14} />
              <p className="text-sm text-[var(--foreground)] mt-3 line-clamp-3 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-7 h-7 bg-[#FF1A1A]/10 text-[#FF1A1A] flex items-center justify-center font-bold text-xs rounded">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-medium text-[var(--foreground)]">{review.name}</p>
                  <p className="text-[10px] text-[var(--muted-foreground)]">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={YELP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF1A1A] text-white text-sm font-medium hover:bg-[#e01717] transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.271 7.124c-.752-1.476-1.563-2.873-2.428-4.208-.424-.654-1.135-.944-1.827-.748-.731.207-1.264.862-1.335 1.641-.133 1.456.137 3.65.807 6.533.086.368.344.666.695.802.352.136.746.094 1.063-.113l3.71-2.423c.376-.246.577-.653.543-1.1-.033-.446-.296-.818-.696-1.004l-.532.62z" />
            </svg>
            Read All Reviews on Yelp
            <ExternalLink size={14} />
          </a>
          <a
            href={`${YELP_URL}#reviews`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border)] text-[var(--foreground)] text-sm hover:bg-[var(--muted)] transition-colors"
          >
            <MessageSquare size={14} />
            Write a Review
          </a>
        </div>
      </div>
    </section>
  );
}
