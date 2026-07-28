import { useState } from "react";

// ✅ FIX: Images public/ folder mein move karo
// src/assets/api/ → public/api/
// Phir path "/api/p1.png" likhte hain (no import needed)
//  { id: 1, content: <CardContent image="/api/p1.png" /> },
//   { id: 2, content: <CardContent image="/api/p4.png" /> },
//   { id: 3, content: <CardContent image="/api/p6.png" /> },
//   { id: 4, content: <CardContent image="/api/p8.png" /> },
  // { id: 5, content: <CardContent image="/api/p2.png" /> },
const defaultCards = [
  { id: 1, content: <CardContent image="https://tse1.mm.bing.net/th/id/OIP.ay_2SKu12q6zHBN6ECKRGwHaEK?r=0&dpr=2&pid=ImgDetMain&o=7&rm=3" /> },
  { id: 2, content: <CardContent image="https://wallpapercave.com/wp/wp6804258.jpg" /> },
  { id: 3, content: <CardContent image="https://wallpaperaccess.com/full/13248303.jpg" /> },
  { id: 4, content: <CardContent image="https://tse3.mm.bing.net/th/id/OIP.UzikjKFiP8GuewhmeprRCQHaLn?r=0&pid=ImgDet&w=200&h=313&c=7&dpr=2&o=7&rm=3" /> },
  { id: 5, content: <CardContent image="https://image.tmdb.org/t/p/original/z0gRHPKq0uX2YY5YqKRLiRCoBqN.jpg" /> },
];
function CardContent({ image }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div
        className="card-bg"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)",
        }}
      />
    </div>
  );
}

export default function ExpandableCards({
  cards = defaultCards,
  defaultExpanded = 3,
  className = "",
}) {
  const [expandedId, setExpandedId] = useState(defaultExpanded);

  return (
    <>
      <style>{`
        .ec-page { display:flex; flex-direction:column; align-items:center; padding:2rem 1.5rem; font-family:'DM Sans',sans-serif; }
        .ec-subtitle { font-size:13px; color:rgba(255,255,255,0.45); margin-bottom:1rem; }
        .ec-container { display:flex; gap:10px; height:clamp(280px,45vh,420px); width:100%; max-width:900px; border-radius:16px; overflow:hidden; }
        .ec-card { position:relative; border-radius:14px; overflow:hidden; cursor:pointer; flex:1; transition:flex 0.55s cubic-bezier(0.4,0,0.2,1); border:0.5px solid rgba(255,255,255,0.08); outline:none; }
        .ec-card.is-expanded { flex:4.5; }
        .ec-card:hover .card-bg, .ec-card:focus .card-bg { transform:scale(1.04); }
        .ec-dots { display:flex; gap:6px; margin-top:1.5rem; }
        .ec-dot { width:6px; height:6px; border-radius:50%; background:rgba(255,255,255,0.2); cursor:pointer; border:none; padding:0; transition:background 0.2s, width 0.3s; }
        .ec-dot.dot-active { background:#fff; width:20px; border-radius:3px; }
      `}</style>

      <div className={`ec-page ${className}`}>
        <p className="ec-subtitle">Hover or click any card to expand it.</p>

        <div className="ec-container">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`ec-card${expandedId === card.id ? " is-expanded" : ""}`}
              onMouseEnter={() => setExpandedId(card.id)}
              onClick={() => setExpandedId(card.id)}
              onFocus={() => setExpandedId(card.id)}
              tabIndex={0}
              role="button"
              aria-expanded={expandedId === card.id}
            >
              {card.content}
            </div>
          ))}
        </div>

        <div className="ec-dots" role="tablist">
          {cards.map((card) => (
            <button
              key={card.id}
              className={`ec-dot${expandedId === card.id ? " dot-active" : ""}`}
              onClick={() => setExpandedId(card.id)}
              role="tab"
              aria-selected={expandedId === card.id}
              aria-label={`Card ${card.id}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
