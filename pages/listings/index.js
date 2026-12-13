import Link from "next/link";
import Head from "next/head";
import { LISTINGS } from "../../lib/listings";

export default function ListingsIndex() {
  const items = Object.values(LISTINGS);

  const activeListings = items
    .filter((l) => l.status !== "sold")
    .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
  const soldListings = items.filter((l) => l.status === "sold").sort((a, b) => (b.closedDate || "").localeCompare(a.closedDate || ""));

  const siteUrl = "https://listings.joselo.net";
  const listSchema = {
    "@context": "https://schema.org", "@type": "CollectionPage",
    name: "Puerto Vallarta Listings | Gerry Ray & Joselo Cortes",
    url: `${siteUrl}/listings`,
    mainEntity: { "@type": "ItemList", itemListElement: [...activeListings, ...soldListings].map((l, i) => ({
      "@type": "ListItem", position: i + 1, name: l.title,
      url: `${siteUrl}/listings/${l.slug}`
    })) }
  };
  return (
    <>
    <Head>
      <title>Puerto Vallarta MLS Listings | Gerry Ray & Joselo Cortes</title>
      <meta name="description" content="Explore active and sold Puerto Vallarta MLS listings represented by Gerry Ray and Joselo Cortes of Ron Morgan Properties." />
      <link rel="canonical" href={`${siteUrl}/listings`} />
      <meta property="og:title" content="Puerto Vallarta MLS Listings | Gerry Ray & Joselo Cortes" />
      <meta property="og:description" content="Active listings and past sales represented by Gerry Ray and Joselo Cortes of Ron Morgan Properties." />
      <meta property="og:url" content={`${siteUrl}/listings`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema).replace(/</g, "\u003c") }} />
    </Head>
    <main className="page">
      <header className="header">
        <div className="team">Gerry Ray + Joselo Cortes <span> | Ron Morgan Properties</span></div>
        <h1>Puerto Vallarta Listings</h1>
        <p>Explore active MLS listings and past sales represented by Gerry Ray and Joselo Cortes of Ron Morgan Properties.</p>
      </header>

      <ListingSection title="Active Listings" listings={activeListings} />
      <ListingSection title="Sold Listings" listings={soldListings} muted />

      <style jsx>{`
        .page {
          max-width: 1100px;
          margin: 0 auto;
          padding: 32px 18px 60px;
          font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI,
            Roboto, Helvetica, Arial;
          color: #0f172a;
        }

        .team { font-weight: 750; color: #1e40af; margin-bottom: 12px; font-size: 17px; }
        .team span { font-size: 13px; color: #64748b; font-weight: 400; }
        .header {
          margin-bottom: 30px;
        }

        h1 {
          font-size: 42px;
          margin: 0 0 8px;
        }

        .header p {
          color: #64748b;
          font-size: 17px;
          margin: 0;
        }
      `}</style>
    </main>
    </>
  );
}

function ListingSection({ title, listings, muted = false }) {
  if (!listings.length) return null;

  return (
    <section className="section">
      <h2>{title}</h2>
      {muted && <SalesSummary listings={listings} />}

      <div className="cards">
        {listings.map((listing) => (
          <div
            key={listing.slug}
            className={`card ${muted ? "muted" : ""}`}
          >
            <Link
              href={`/listings/${listing.slug}`}
              className="listingLink"
            >
              <div className="imageWrap">
                <img
                  src={listing.photos?.[0]?.src || "/photos/placeholder.jpg"}
                  alt={listing.photos?.[0]?.alt || listing.title}
                />
        
                {listing.status === "sold" && (
                  <div className="statusBadge">Sold</div>
                )}
              </div>
        
              <div className="content">
                <div className="price">{listing.status === "sold" ? "Sold: " : ""}{listing.priceText}</div>
                <div className="mlsMeta">MLS #{listing.mlsNumber}{listing.closedDate ? ` · Closed ${new Date(`${listing.closedDate}T12:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}` : ""}</div>
                <h3>{listing.title}</h3>
                <p>{listing.subtitle}</p>
                <div className="area">{listing.addressOrArea}</div>
              </div>
            </Link>
        
            {listing.comparisonUrl && (
              <div className="comparisonWrap">
                <a
                  href={listing.comparisonUrl}
                  className="comparisonButton"
                >
                  How does this listing compare?
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

      <style jsx>{`
        .section {
          margin-top: 34px;
        }

        h2 {
          font-size: 26px;
          margin: 0 0 16px;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .card {
          display: block;
          overflow: hidden;
          border-radius: 22px;
          border: 1px solid #e2e8f0;
          background: white;
          color: inherit;
          text-decoration: none;
          box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        
        .card:hover {
          transform: translateY(-3px);
          box-shadow: 0 20px 38px rgba(15, 23, 42, 0.12);
        }

        .mlsMeta { font-size: 12px; color: #64748b; margin-top: 7px; }
        .card.muted {
          opacity: 0.82;
        }

        .listingLink {
          display: block;
          color: inherit;
          text-decoration: none;
        }
        
        .comparisonWrap {
          padding: 0 18px 18px;
        }
        
        .comparisonButton {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        
          width: 100%;
          box-sizing: border-box;
        
          padding: 12px 15px;
          border-radius: 12px;
        
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          color: #166534;
        
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
        
          transition: background 0.2s ease, border-color 0.2s ease,
            transform 0.2s ease;
        }
        
        .comparisonButton:hover {
          background: #dcfce7;
          border-color: #86efac;
          transform: translateY(-1px);
        }

        .imageWrap {
          position: relative;
          height: 280px;
          background: #0f172a;
        }

        .imageWrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .statusBadge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: #0f172a;
          color: white;
          padding: 7px 11px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .content {
          padding: 18px;
        }

        .price {
          display: inline-block;
          margin-bottom: 10px;
          background: #eff6ff;
          color: #1d4ed8;
          padding: 7px 10px;
          border-radius: 999px;
          font-weight: 800;
          font-size: 14px;
        }

        h3 {
          margin: 0 0 8px;
          font-size: 23px;
          line-height: 1.15;
        }

        p {
          margin: 0 0 12px;
          color: #475569;
          line-height: 1.45;
        }

        .area {
          color: #64748b;
          font-size: 14px;
          font-weight: 600;
        }

        @media (max-width: 760px) {
          .cards {
            grid-template-columns: 1fr;
          }

          .imageWrap {
            height: 240px;
          }
        }
      `}</style>
    </section>
  );
}


function SalesSummary({ listings }) {
  const byYear = new Map();
  for (const listing of listings) {
    if (listing.status !== "sold") continue;
    const year = /^(\d{4})-\d{2}-\d{2}$/.exec(listing.closedDate || "")?.[1];
    const match = /^\$([\d,]+(?:\.\d{1,2})?)\s*USD$/i.exec(listing.priceText || "");
    if (!year || !match) continue;
    const amount = Number(match[1].replace(/,/g, ""));
    if (!Number.isFinite(amount)) continue;
    const entry = byYear.get(year) || { volume: 0, count: 0 };
    entry.volume += amount;
    entry.count += 1;
    byYear.set(year, entry);
  }
  const years = [...byYear.entries()].sort(([a], [b]) => b.localeCompare(a));
  if (!years.length) return null;
  const total = years.reduce((sum, [, entry]) => sum + entry.volume, 0);
  const count = years.reduce((sum, [, entry]) => sum + entry.count, 0);
  const money = (value) => new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: 0
  }).format(value);
  return (
    <div className="salesSummary">
      <div className="years">
        {years.map(([year, entry]) => (
          <div className="year" key={year}>
            <div className="label">{year} Sales Volume</div>
            <div className="amount">{money(entry.volume)}</div>
            <div className="detail">USD · {entry.count} {entry.count === 1 ? "property" : "properties"} sold</div>
          </div>
        ))}
      </div>
      <div className="total">
        <div><div className="label">Total Featured Sales</div><div className="totalAmount">{money(total)} USD</div></div>
        <div className="detail">{count} {count === 1 ? "property" : "properties"}</div>
      </div>
      {count < listings.length && <div className="detail">Totals include only sales with a recorded closing date and USD sold price.</div>}
      <style jsx>{`
        .salesSummary { border: 1px solid #e2e8f0; border-radius: 18px; padding: 18px; margin-bottom: 20px; background: #fff; }
        .years { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 12px; }
        .year { border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; }
        .label { font-size: 14px; font-weight: 650; color: #475569; }
        .amount { font-size: clamp(23px, 4vw, 30px); font-weight: 800; color: #166534; margin: 4px 0; font-variant-numeric: tabular-nums; }
        .detail { font-size: 13px; color: #64748b; }
        .total { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; border-top: 1px solid #e2e8f0; margin-top: 16px; padding-top: 14px; }
        .totalAmount { font-size: 23px; font-weight: 800; color: #0f172a; font-variant-numeric: tabular-nums; }
      `}</style>
    </div>
  );
}
