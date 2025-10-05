import { useMemo, useState } from 'react';

const tabs = [
  { key: 'mobile', label: 'Mobile' },
  { key: 'awb', label: 'AWB' },
  { key: 'order', label: 'Order ID' },
  { key: 'lrn', label: 'LRN' }
];

export default function TrackShipment() {
  const [activeTab, setActiveTab] = useState('awb');
  const [input, setInput] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const endpointFor = (type, value) => {
    switch (type) {
      case 'mobile': return `/api/track/mobile/${encodeURIComponent(value)}`;
      case 'order':  return `/api/track/order/${encodeURIComponent(value)}`;
      case 'lrn':    return `/api/track/lrn/${encodeURIComponent(value)}`;
      default:       return `/api/track/${encodeURIComponent(value)}`; // AWB
    }
  };

  const placeholder = useMemo(() => {
    const found = tabs.find(t => t.key === activeTab);
    return `Enter ${found?.label || 'number'}`;
  }, [activeTab]);

  const handleTrack = async () => {
    if (!input.trim()) { setError('Enter a valid number'); return; }
    setError('');
    setLoading(true);
    setTrackingData(null);
    try {
      const res = await fetch(endpointFor(activeTab, input.trim()));
      if (!res.ok) throw new Error('Shipment not found');
      const data = await res.json();
      setTrackingData(data);
    } catch (e) {
      setError(e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (e) => { if (e.key === 'Enter') handleTrack(); };

  return (
    <div style={{ minHeight: '100vh', color:'#0f172a' }}>
      {/* Global reset */}
      <style>{`
        html, body, #__next { height: 100%; }
        body { margin: 0; }
        @media (prefers-reduced-motion: reduce) {
          .no-motion { transition: none !important; animation: none !important; }
        }
      `}</style>

      {/* Hero section */}
      <section
        style={{
          position:'relative',
          minHeight:'100dvh',       // allow dynamic viewport height
          height:'auto',            // content may grow
          overflow:'visible'        // enable scrolling if needed
        }}
      >
        {/* Background image */}
        <div
          aria-hidden
          style={{
            position:'absolute',
            inset:0,
            background: "url('/img/background.png') center/cover no-repeat, #101828",
            filter:'saturate(1.05) contrast(1.05) brightness(1.05)',
            zIndex:0
          }}
        />

        {/* Vertical dark overlay */}
        <div
          aria-hidden
          style={{
            position:'absolute', inset:0,
            background:'linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,.35))',
            zIndex:1
          }}
        />

        {/* Left scrim for contrast */}
        <div
          aria-hidden
          style={{
            position:'absolute', left:0, top:0, bottom:0, width:'56%',
            background:'linear-gradient(90deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,.15) 60%, rgba(0,0,0,0) 100%)',
            zIndex:2
          }}
        />

        {/* Foreground content */}
        <div
          className="track-hero"
          style={{
            position:'relative',
            zIndex:3,
            padding:'4rem 1rem 6rem',
            paddingTop: 'max(3rem, env(safe-area-inset-top))',
            paddingBottom: 'max(4rem, env(safe-area-inset-bottom))'
          }}
        >
          <div
            className="track-grid"
            style={{
              maxWidth:1100,
              margin:'0 auto',
              display:'grid',
              gridTemplateColumns:'1.2fr 1fr',
              gap:'2rem',
              color:'#e5e7eb'
            }}
          >
            {/* Left: headline + stats */}
            <div>
              <h1 style={{
                fontSize:'clamp(26px, 5vw, 44px)',
                lineHeight:1.1, margin:0,
                color:'#dbeafe', textShadow:'0 2px 14px rgba(0,0,0,.35)'
              }}>
                Track shipments with clarity and speed
              </h1>
              <p style={{ marginTop:12, color:'#e2e8f0' }}>
                Real‑time updates, smart inputs, and a clean timeline built for scale.
              </p>

              {/* Stats: 3 across desktop, forced 2-2 on mobile */}
              <div className="stats-wrap">
                {['3.4Bn+ Parcels','99.5% Coverage','33K+ Businesses','6.1Mn+ Tonnes'].map((s,i)=>(
                  <div key={i} className="stat-chip">{s}</div>
                ))}
              </div>
            </div>

            {/* Right: tracking card */}
            <div
              className="track-card"
              style={{
                background:'#ffffff',
                color:'#0f172a',
                border:'1px solid rgba(2,6,23,.08)',
                borderRadius:16,
                boxShadow:'0 22px 60px rgba(0,0,0,.20)',
                padding:'0.9rem',
                width:'100%',
                maxWidth:520,
                marginLeft:'auto'
              }}
            >
              {/* Tabs */}
              <div style={{
                display:'grid',
                gridTemplateColumns:`repeat(${tabs.length},1fr)`,
                background:'#f2f5f9',
                borderRadius:12,
                padding:4
              }}>
                {tabs.map(t=>(
                  <button
                    key={t.key}
                    onClick={()=>setActiveTab(t.key)}
                    style={{
                      cursor:'pointer',
                      border:'none',
                      padding:'.55rem .75rem',
                      borderRadius:10,
                      background: activeTab===t.key ? '#0f172a' : 'transparent',
                      color: activeTab===t.key ? '#ffffff' : '#0f172a',
                      fontWeight:600,
                      transition:'all .2s'
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Input + CTA */}
              <div className="track-input-row" style={{ display:'flex', gap:8, marginTop:14 }}>
                <input
                  value={input}
                  onChange={e=>setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder={placeholder}
                  inputMode={activeTab==='mobile' ? 'tel' : 'text'}
                  style={{
                    flex:1,
                    padding:'.9rem 1rem',
                    background:'#f8fafc',
                    color:'#0f172a',
                    borderRadius:10,
                    border:'1px solid #d0d7e2',
                    outline:'none'
                  }}
                />
                <button
                  onClick={handleTrack}
                  disabled={loading}
                  className="no-motion"
                  style={{
                    padding:'.9rem 1.2rem',
                    border:'none',
                    borderRadius:10,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    background: loading
                      ? 'linear-gradient(90deg,#f59e0b,#d97706)'
                      : 'linear-gradient(90deg,#f97316,#ea580c)',
                    color:'#1b1007',
                    fontWeight:800,
                    boxShadow: loading
                      ? '0 0 0 rgba(0,0,0,0)'
                      : '0 8px 22px rgba(234, 88, 12, .35)',
                    transition:'transform .06s ease, box-shadow .2s ease, opacity .2s ease'
                  }}
                  onMouseDown={e=>{ if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) e.currentTarget.style.transform='translateY(1px)'; }}
                  onMouseUp={e=>{ e.currentTarget.style.transform='translateY(0)'; }}
                >
                  {loading ? 'Tracking…' : 'Track'}
                </button>
              </div>

              {loading && <p style={{ marginTop:10, color:'#475569' }}>Fetching live status…</p>}
              {error && <p style={{ marginTop:10, color:'#b91c1c' }}>Error: {error}</p>}

              {/* Results */}
              {trackingData && (
                <div style={{
                  marginTop:16,
                  background:'#f9fafb',
                  border:'1px solid #e5e7eb',
                  padding:'1rem',
                  borderRadius:12,
                  color:'#0f172a'
                }}>
                  <h3 style={{ margin:'0 0 .5rem 0' }}>Shipment status</h3>
                  <div style={{
                    display:'grid',
                    gridTemplateColumns:'1fr 1fr',
                    gap:8,
                    fontSize:14
                  }}>
                    <div><span style={{ opacity:.7 }}>Number:</span> {trackingData.shipmentNumber}</div>
                    <div><span style={{ opacity:.7 }}>Status:</span> {trackingData.status}</div>
                    <div><span style={{ opacity:.7 }}>Origin:</span> {trackingData.origin}</div>
                    <div><span style={{ opacity:.7 }}>Destination:</span> {trackingData.destination}</div>
                    <div><span style={{ opacity:.7 }}>ETA:</span> {trackingData.expectedDelivery}</div>
                  </div>

                  {Array.isArray(trackingData.history) && (
                    <ul style={{ marginTop:14, listStyle:'none', padding:0 }}>
                      {trackingData.history.map((h, i)=>(
                        <li key={i} style={{ display:'flex', gap:10, alignItems:'flex-start', marginBottom:10 }}>
                          <span style={{
                            width:10,
                            height:10,
                            borderRadius:'50%',
                            background: i===0 ? '#f97316' : '#cbd5e1',
                            marginTop:6
                          }} />
                          <div>
                            <div style={{ fontWeight:600 }}>{h.status}</div>
                            <div style={{ fontSize:12, color:'#475569' }}>{h.location} • {h.time}</div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Responsive tweaks */}
      <style>{`
        /* Stats: default 3 across; mobile 2-2 */
        .stats-wrap {
          margin-top: 18px;
          display: grid;
          grid-template-columns: repeat(3, max-content);
          gap: 0.75rem;
          align-items: start;
        }
        .stat-chip {
          background: rgba(17,24,39,.60);
          border: 1px solid rgba(255,255,255,.10);
          padding: .55rem .70rem;
          border-radius: 10px;
          font-size: 13px;
          color: #e5e7eb;
          backdrop-filter: saturate(1.1) blur(2px);
          white-space: nowrap;
        }

        @media (max-width: 1100px) {
          .track-card { max-width: 640px !important; }
        }
        @media (max-width: 980px) {
          .track-grid { grid-template-columns: 1fr !important; gap: 1.1rem !important; }
          .track-hero { padding: 2rem 1rem 2.75rem !important; }
          .track-card { margin: 0 auto !important; max-width: 480px !important; }
        }

        /* Force two chips per row on mobile (2-2 layout) */
        @media (max-width: 600px) {
          .stats-wrap {
            grid-template-columns: repeat(2, 1fr); /* 2 per row */
            gap: 0.6rem;
            max-width: 420px;
          }
          .stat-chip {
            width: 100%;
            text-align: center;
            font-size: 12px;
            padding: .5rem .6rem;
            background: rgba(2,6,23,.55);
          }
        }

        /* Optional: single column for ultra-small widths */
        @media (max-width: 340px) {
          .stats-wrap { grid-template-columns: 1fr; }
        }

        @media (max-width: 560px) {
          .track-input-row { flex-direction: column !important; }
          .track-input-row > button { width: 100% !important; }
          .track-card { border-radius: 14px !important; padding: 0.85rem !important; }
        }
      `}</style>
    </div>
  );
}
