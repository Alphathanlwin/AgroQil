import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const locations = {
  Pathein: { township: 'Pathein Township', rain: 82, temp: 31, humidity: 76, soil: 42, flood: 'Moderate', crop: 'Favorable' },
  Myaungmya: { township: 'Myaungmya Township', rain: 64, temp: 33, humidity: 71, soil: 36, flood: 'Low', crop: 'Favorable' },
  Labutta: { township: 'Labutta Township', rain: 108, temp: 30, humidity: 84, soil: 58, flood: 'Elevated', crop: 'Monitor' },
}

const previewableImageTypes = new Set(['image/jpeg', 'image/png', 'image/webp'])
const maxPreviewFileSize = 10 * 1024 * 1024

function isPreviewableImage(file) {
  return file.size > 0 && file.size <= maxPreviewFileSize && previewableImageTypes.has(file.type)
}

const icons = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  arrowUp: <path d="m7 14 5-5 5 5" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  cloud: <><path d="M20 16.2A4.8 4.8 0 0 0 18 7h-1.3A7 7 0 1 0 5 16.2" /><path d="M8 16v5m4-5v5m4-5v5" /></>,
  droplet: <path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z" />,
  thermometer: <><path d="M14 14.8V5a3 3 0 0 0-6 0v9.8a5 5 0 1 0 6 0Z" /><path d="M11 11v6" /></>,
  leaf: <><path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-6 10-16Z" /><path d="M5 20c3-5 6-7 11-10" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" /></>,
  upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m17 8-5-5-5 5m5-5v12" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
}

function Icon({ name, size = 18, className = '' }) {
  return (
    <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  )
}

function BrandMark() {
  return <span aria-hidden="true" className="brand-mark"><span /></span>
}

function FieldMap({ location }) {
  return (
    <div className="field-map" aria-label={`Illustrative field map for ${location}`}>
      <div className="map-grid" />
      <svg className="map-art" viewBox="0 0 620 310" role="img" aria-label="Illustrative river delta and farm plots">
        <defs>
          <linearGradient id="land" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#284637" />
            <stop offset="1" stopColor="#1c392f" />
          </linearGradient>
          <linearGradient id="river" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#548b81" stopOpacity=".76" />
            <stop offset="1" stopColor="#426f6c" stopOpacity=".48" />
          </linearGradient>
        </defs>
        <path d="M0 0h620v310H0z" fill="url(#land)" />
        <g fill="none" stroke="#90a987" strokeOpacity=".22" strokeWidth="1">
          <path d="M20 65 171 0m-85 118L291 0M30 212 433 0m-65 310L620 88M0 285 551 0M137 310 620 61M0 151 332 310m-157-310L620 262M0 64l551 246M282 0 0 271M432 0 0 235" />
          <path d="M80 0v310M176 0v310M272 0v310M368 0v310M464 0v310M560 0v310M0 55h620M0 130h620M0 205h620M0 280h620" />
        </g>
        <path d="M330-18c-6 46 27 61 8 98-18 35-2 53-25 79-19 22-2 44-31 70-18 16-9 36-42 64l-16 20h70c13-27 4-44 25-66 25-26 7-49 26-72 23-28 9-50 26-78 20-33 0-53 20-83 13-21 7-45 3-62Z" fill="url(#river)" />
        <path d="M331 25c-35 22-53 43-82 50m81 20c31 14 45 32 74 40m-93 16c-36 12-52 31-79 51m91-25c32 17 42 39 63 58m-91-6c-32 19-40 41-65 63m81-33c27 19 34 39 51 58" fill="none" stroke="#78a096" strokeOpacity=".52" strokeWidth="2" />
        <g fill="#e1ae62" stroke="#f1ca8c" strokeWidth="2">
          <circle cx="253" cy="93" r="5" /><circle cx="371" cy="143" r="4" /><circle cx="239" cy="201" r="4" />
        </g>
        <circle cx="253" cy="93" r="14" fill="#edb85c" fillOpacity=".15" />
        <circle cx="253" cy="93" r="9" fill="none" stroke="#edb85c" strokeOpacity=".7" />
      </svg>
      <div className="map-label map-label-top"><span className="map-dot" /> Ayeyarwady Region <span className="map-divider">/</span> Myanmar</div>
      <div className="map-pin map-pin-main"><span /><b>{location}</b></div>
      <div className="map-pin map-pin-east"><span /></div>
      <div className="map-pin map-pin-south"><span /></div>
      <div className="map-controls" aria-label="Map controls">
        <button type="button" aria-label="Zoom in" onClick={(event) => event.currentTarget.closest('.field-map').classList.toggle('map-zoomed')}>+</button>
        <button type="button" aria-label="Zoom out" onClick={(event) => event.currentTarget.closest('.field-map').classList.remove('map-zoomed')}>−</button>
      </div>
      <div className="map-legend"><span /> Sample field location <span className="legend-line" /> River network</div>
      <div className="map-caption">Illustrative map · not live GIS data</div>
    </div>
  )
}

function App() {
  const [location, setLocation] = useState('Pathein')
  const [readings, setReadings] = useState({ temperature: '', humidity: '', soil: '' })
  const [savedReadings, setSavedReadings] = useState(null)
  const [photo, setPhoto] = useState('')
  const [photoName, setPhotoName] = useState('')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [assistantLanguage, setAssistantLanguage] = useState('en')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const uploadRef = useRef(null)
  const photoCanvasRef = useRef(null)
  const current = locations[location]

  useEffect(() => {
    if (!photo) return undefined
    let cancelled = false
    createImageBitmap(photo).then((bitmap) => {
      if (cancelled) {
        bitmap.close()
        return
      }
      const canvas = photoCanvasRef.current
      const context = canvas?.getContext('2d')
      if (!canvas || !context) {
        bitmap.close()
        return
      }
      const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height))
      canvas.width = Math.max(1, Math.round(bitmap.width * scale))
      canvas.height = Math.max(1, Math.round(bitmap.height * scale))
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
      bitmap.close()
    }).catch(() => {
      if (!cancelled) {
        setPhoto(null)
        setPhotoName('')
      }
    })
    return () => {
      cancelled = true
    }
  }, [photo])

  const soilMoisture = savedReadings?.soil ?? current.soil
  const riskScore = useMemo(() => {
    const heatRisk = savedReadings?.temperature > 35 ? 18 : 0
    const dryRisk = soilMoisture < 30 ? 22 : 0
    const wetRisk = current.rain > 100 ? 16 : 0
    return Math.min(92, Math.max(12, 28 + heatRisk + dryRisk + wetRisk))
  }, [current.rain, savedReadings, soilMoisture])
  const riskLevel = riskScore >= 65 ? 'High' : riskScore >= 35 ? 'Watch' : 'Low'

  function updateReading(event) {
    const { name, value } = event.target
    setReadings((previous) => ({ ...previous, [name]: value }))
  }

  function saveReadings(event) {
    event.preventDefault()
    const values = Object.fromEntries(
      Object.entries(readings)
        .filter(([, value]) => value !== '')
        .map(([key, value]) => [key, Number(value)]),
    )
    if (Object.keys(values).length) {
      setSavedReadings((previous) => ({ ...previous, ...values }))
    }
  }

  function selectPhoto(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!isPreviewableImage(file)) return
    setPhoto(file)
    setPhotoName(file.name)
  }

  function sendMessage(event) {
    event.preventDefault()
    const prompt = message.trim()
    if (!prompt) return
    const advice = assistantLanguage === 'my'
      ? `${location} အတွက် နမူနာဒက်ရှ်ဘုတ်တွင် မကြာသေးမီ မိုးရေချိန် ${current.rain} mm နှင့် ခန့်မှန်းနမူနာ အန္တရာယ်အမှတ် ${riskScore}% ကို ပြထားသည်။ မိုးသည်းထန်ပြီးနောက် ရေစီးရေလာကို စစ်ဆေးပါ။ ဆုံးဖြတ်ချက်မချမီ ဒေသခံ စိုက်ပျိုးရေးပညာရှင်နှင့် တိုင်ပင်ပါ။`
      : `For ${location}, the sample dashboard shows ${current.rain} mm of recent rainfall and a ${riskScore}% illustrative risk score. Check field drainage after heavy rain, and compare these demo values with local extension guidance before changing inputs.`
    setMessages((previous) => [...previous, { question: prompt, answer: advice }])
    setMessage('')
  }

  function askSampleQuestion(question) {
    setMessage(question)
  }

  return (
    <div className="app-shell">
      <aside className="side-rail">
        <a className="brand" href="#overview" aria-label="AgroQil home">
          <BrandMark />
          <span>agro<span className="brand-light">qil</span></span>
        </a>
        <div className="rail-rule" />
        <p className="rail-caption">Workspace</p>
        <nav className="rail-nav" aria-label="Main navigation">
          <a className="rail-link active" href="#overview" aria-label="Overview"><span className="rail-icon"><Icon name="sun" /></span><span>Overview</span></a>
          <a className="rail-link" href="#field" aria-label="Field intelligence"><span className="rail-icon"><Icon name="pin" /></span><span>Field intelligence</span></a>
          <a className="rail-link" href="#crop-health" aria-label="Crop health"><span className="rail-icon"><Icon name="leaf" /></span><span>Crop health</span><span className="nav-count">1</span></a>
          <a className="rail-link" href="#assistant" aria-label="AgriQill assistant"><span className="rail-icon"><Icon name="spark" /></span><span>AgriQill assistant</span></a>
        </nav>
        <div className="rail-bottom">
          <div className="season-card">
            <span className="season-icon"><Icon name="leaf" size={16} /></span>
            <span className="season-kicker">Growing season</span>
            <strong>Monsoon · 2026</strong>
            <span className="season-progress"><i /></span>
            <span className="season-foot">Mid-season <b>62%</b></span>
          </div>
          <div className="profile">
            <span className="avatar">AF</span>
            <span><strong>Ayeyarwady farm</strong><small>Field workspace</small></span>
            <button type="button" className="more-button" aria-label="Workspace options">···</button>
          </div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <button type="button" className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileMenuOpen((open) => !open)}><Icon name="menu" /></button>
          <div className={`topbar-nav ${mobileMenuOpen ? 'topbar-nav-open' : ''}`}>
            <a className="topbar-active" href="#overview" onClick={() => setMobileMenuOpen(false)}>Dashboard</a>
            <a href="#field" onClick={() => setMobileMenuOpen(false)}>Field monitor</a>
            <a href="#crop-health" onClick={() => setMobileMenuOpen(false)}>Crop health</a>
          </div>
          <div className="topbar-right">
            <span className="data-status"><i /> Prototype data</span>
            <span className="topbar-date">29 Dec 2026</span>
            <span className="avatar avatar-small">AF</span>
          </div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> FIELD INTELLIGENCE <span className="eyebrow-dot">·</span> AYEYARWADY, MYANMAR</p>
              <h1>Good morning, <em>farmer.</em></h1>
              <p className="welcome-copy">A clearer view of your field starts here. Let’s see what the season is telling us.</p>
            </div>
            <label className="location-select">
              <span className="location-icon"><Icon name="pin" size={16} /></span>
              <span className="location-field"><small>MONITORING AREA</small>
                <select value={location} onChange={(event) => { setLocation(event.target.value); setSavedReadings(null) }} aria-label="Select monitoring area">
                  {Object.keys(locations).map((name) => <option key={name}>{name}</option>)}
                </select>
              </span>
              <span className="select-caret">⌄</span>
            </label>
          </section>

          <section className="weather-strip" aria-label="Current sample conditions">
            <div className="weather-main"><span className="weather-icon"><Icon name="cloud" size={25} /></span><div><strong>{savedReadings?.temperature ?? current.temp}°</strong><span>Partly cloudy</span></div></div>
            <div className="weather-detail"><span>Feels like</span><strong>{(savedReadings?.temperature ?? current.temp) + 2}°C</strong></div>
            <div className="weather-detail"><span>Rainfall · 7 days</span><strong>{current.rain} <small>mm</small></strong></div>
            <div className="weather-detail"><span>Humidity</span><strong>{savedReadings?.humidity ?? current.humidity}<small>%</small></strong></div>
            <div className="weather-outlook"><span className="outlook-icon"><Icon name="sun" size={17} /></span><span>Next 3 days</span><strong>Showers likely</strong><span className="outlook-chance">60% chance</span></div>
            <span className="weather-note">Illustrative conditions · sample data</span>
          </section>

          <section className="metrics-grid" aria-label="Field indicators">
            <article className="metric-card">
              <div className="metric-top"><span className="metric-label">Crop suitability</span><span className="metric-icon icon-green"><Icon name="leaf" size={17} /></span></div>
              <div className="metric-value">{current.crop}<span className="metric-trend"><Icon name="arrowUp" size={13} /> Rice</span></div>
              <div className="metric-foot"><span className="mini-bars bars-green"><i /><i /><i /><i /><i /><i /><i /></span><span>Based on seasonal profile</span></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span className="metric-label">Environmental risk</span><span className="metric-icon icon-amber"><Icon name="shield" size={17} /></span></div>
              <div className="metric-value">{riskScore}<span className="metric-unit">/ 100</span><span className={`risk-pill risk-${riskLevel.toLowerCase()}`}><i /> {riskLevel}</span></div>
              <div className="metric-foot"><span className={`risk-meter risk-meter-${riskLevel.toLowerCase()}`}><i style={{ width: `${riskScore}%` }} /></span><span>Flood + weather signals</span></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span className="metric-label">Soil moisture</span><span className="metric-icon icon-blue"><Icon name="droplet" size={17} /></span></div>
              <div className="metric-value">{soilMoisture}<span className="metric-unit">%</span><span className="metric-trend">Within range</span></div>
              <div className="metric-foot"><span className="moisture-meter"><i style={{ width: `${soilMoisture}%` }} /></span><span>Manual / sample reading</span></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span className="metric-label">Crop health</span><span className="metric-icon icon-lilac"><Icon name="sun" size={17} /></span></div>
              <div className="metric-value">Looking good<span className="metric-trend">No scan yet</span></div>
              <div className="metric-foot"><span className="health-dots"><i /><i /><i /><i /><i /></span><span>Upload a leaf photo to screen</span></div>
            </article>
          </section>

          <section className="dashboard-grid">
            <article className="panel map-panel" id="field">
              <div className="panel-heading">
                <div><p className="section-kicker">LANDSCAPE MONITOR</p><h2>Field conditions</h2></div>
                <button className="subtle-button" type="button" onClick={() => document.getElementById('readings').scrollIntoView({ behavior: 'smooth' })}>Add readings <span>+</span></button>
              </div>
              <FieldMap location={location} />
              <div className="field-summary">
                <div className="summary-area"><span className="summary-icon"><Icon name="pin" size={17} /></span><span><strong>{current.township}</strong><small>Ayeyarwady Region · Myanmar</small></span></div>
                <div className="summary-stat"><small>Flood exposure</small><strong className={current.flood === 'Elevated' ? 'text-amber' : ''}><i className="status-dot" />{current.flood}</strong></div>
                <div className="summary-stat"><small>Crop focus</small><strong><Icon name="leaf" size={14} /> Rice paddy</strong></div>
                <a className="summary-link" href="#readings" aria-label="View field readings"><Icon name="arrow" size={17} /></a>
              </div>
            </article>

            <article className="panel assistant-panel" id="assistant">
              <div className="panel-heading assistant-heading">
                <div className="assistant-title"><span className="assistant-orbit"><Icon name="spark" size={18} /></span><div><p className="section-kicker">YOUR FIELD COMPANION</p><h2>Ask AgriQill</h2></div></div>
                <div className="assistant-actions"><button type="button" className="lang-toggle" onClick={() => setAssistantLanguage((language) => language === 'en' ? 'my' : 'en')} aria-label="Toggle assistant language">{assistantLanguage === 'en' ? 'မြန်မာ' : 'EN'}</button><span className="demo-tag">DEMO</span></div>
              </div>
              <div className="assistant-greeting">
                <span className="assistant-avatar"><Icon name="spark" size={17} /></span>
                <p>{assistantLanguage === 'my' ? <><strong>မင်္ဂလာပါ။</strong> <b>{location}</b> အနီးရှိ အခြေအနေများကို ရှင်းပြပေးနိုင်ပါတယ်။ ဘာကို သိချင်ပါသလဲ။</> : <><strong>Mingalaba!</strong> I can help make sense of the conditions around <b>{location}</b>. What would you like to know?</>}</p>
              </div>
              <div className="suggestion-list">
                <button type="button" onClick={() => askSampleQuestion(assistantLanguage === 'my' ? 'မိုးရွာနိုင်ခြေအတွက် ဘယ်လိုပြင်ဆင်ရမလဲ။' : 'How should I prepare for the forecast rain?')}>{assistantLanguage === 'my' ? 'မိုးရွာနိုင်ခြေအတွက် ဘယ်လိုပြင်ဆင်ရမလဲ။' : 'How should I prepare for the rain?'} <Icon name="chevron" size={14} /></button>
                <button type="button" onClick={() => askSampleQuestion(assistantLanguage === 'my' ? 'လယ်ကွင်းအန္တရာယ်များကို ရှင်းပြပါ။' : 'What do these field risks mean for my rice?')}>{assistantLanguage === 'my' ? 'လယ်ကွင်းအန္တရာယ်များကို ရှင်းပြပါ။' : 'Explain my field risks'} <Icon name="chevron" size={14} /></button>
              </div>
              {messages.length > 0 && <div className="chat-log" aria-live="polite">{messages.slice(-2).map((item, index) => <div className="chat-pair" key={`${item.question}-${index}`}><p className="chat-question">{item.question}</p><p className="chat-answer">{item.answer}</p></div>)}</div>}
              <form className="assistant-input" onSubmit={sendMessage}>
                <label className="visually-hidden" htmlFor="assistant-question">Ask AgriQill a question</label>
                <input id="assistant-question" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask about your field..." />
                <button aria-label="Send question" type="submit"><Icon name="send" size={16} /></button>
              </form>
              <p className="assistant-disclaimer">{assistantLanguage === 'my' ? 'နမူနာအချက်အလက်ကို အသုံးပြုထားသည်။ ဒေသခံပညာရှင်ထံ အတည်ပြုပါ။' : 'Demo responses use sample data. Verify advice locally.'}</p>
            </article>
          </section>

          <section className="lower-grid">
            <article className="panel risk-panel">
              <div className="panel-heading">
                <div><p className="section-kicker">EARLY WARNING</p><h2>Signals to keep an eye on</h2></div>
                <button className="text-button" type="button" onClick={() => document.getElementById('field').scrollIntoView({ behavior: 'smooth' })}>Field overview <Icon name="arrow" size={15} /></button>
              </div>
              <div className="alert-list">
                <div className="alert-item"><span className="alert-symbol alert-rain"><Icon name="cloud" size={17} /></span><span className="alert-copy"><strong>Heavy rainfall possible</strong><small>Review drainage before next showers</small></span><span className="alert-level level-watch">WATCH</span><span className="alert-time">Next 3 days</span></div>
                <div className="alert-item"><span className="alert-symbol alert-heat"><Icon name="thermometer" size={17} /></span><span className="alert-copy"><strong>Warm afternoon temperatures</strong><small>Check standing water in exposed plots</small></span><span className="alert-level level-low">LOW</span><span className="alert-time">This week</span></div>
                <div className="alert-item"><span className="alert-symbol alert-crop"><Icon name="leaf" size={17} /></span><span className="alert-copy"><strong>No crop image on record</strong><small>Screen a rice leaf for visible symptoms</small></span><a className="alert-action" href="#crop-health">Add photo <Icon name="arrow" size={14} /></a></div>
              </div>
              <p className="panel-footnote"><span className="info-mark">i</span> Signals are illustrative and are not official warnings or field-verified forecasts.</p>
            </article>

            <article className="panel disease-panel" id="crop-health">
              <div className="panel-heading disease-heading">
                <div><p className="section-kicker">CROP HEALTH</p><h2>Rice leaf screening</h2></div>
                <span className="image-ai-tag"><Icon name="spark" size={13} /> PHOTO INTAKE</span>
              </div>
              {photo ? (
                <div className="photo-preview">
                  <canvas ref={photoCanvasRef} className="photo-canvas" role="img" aria-label={`Selected crop sample: ${photoName}`} />
                  <div className="photo-overlay"><span className="scan-state"><i /> Image preview ready</span><button type="button" aria-label="Remove selected image" onClick={() => { setPhoto(''); setPhotoName(''); if (uploadRef.current) uploadRef.current.value = '' }}><Icon name="close" size={15} /></button></div>
                  <p>{photoName}</p>
                </div>
              ) : (
                <button type="button" className="upload-zone" onClick={() => uploadRef.current?.click()} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); const file = event.dataTransfer.files?.[0]; if (file && isPreviewableImage(file)) { setPhoto(file); setPhotoName(file.name) } }}>
                  <span className="upload-icon"><Icon name="upload" size={19} /></span>
                  <strong>Drop a rice leaf photo here</strong>
                  <span>or <u>browse files</u> · JPG, PNG or WebP · up to 10 MB</span>
                </button>
              )}
              <input ref={uploadRef} className="visually-hidden" type="file" accept="image/jpeg,image/png,image/webp" onChange={selectPhoto} />
              <div className="screening-note"><span className="screening-check"><Icon name="check" size={12} /></span><span><strong>Preliminary screening only</strong><small>No diagnosis is made in this prototype.</small></span><Icon name="chevron" size={15} /></div>
            </article>
          </section>

          <section className="panel readings-panel" id="readings">
            <div className="panel-heading">
              <div><p className="section-kicker">ON-FARM OBSERVATIONS</p><h2>Bring your own readings</h2><p className="panel-subtitle">Add measurements from a field visit or your own sensor.</p></div>
              <span className="manual-badge">MANUAL INPUT</span>
            </div>
            <form className="readings-form" onSubmit={saveReadings}>
              <label><span><Icon name="thermometer" size={15} /> Temperature</span><span className="input-with-unit"><input name="temperature" type="number" min="-10" max="60" step="0.1" placeholder={`${current.temp}`} value={readings.temperature} onChange={updateReading} /><i>°C</i></span></label>
              <label><span><Icon name="cloud" size={15} /> Relative humidity</span><span className="input-with-unit"><input name="humidity" type="number" min="0" max="100" step="1" placeholder={`${current.humidity}`} value={readings.humidity} onChange={updateReading} /><i>%</i></span></label>
              <label><span><Icon name="droplet" size={15} /> Soil moisture</span><span className="input-with-unit"><input name="soil" type="number" min="0" max="100" step="1" placeholder={`${current.soil}`} value={readings.soil} onChange={updateReading} /><i>%</i></span></label>
              <button type="submit" className="save-button">Update field view <Icon name="arrow" size={15} /></button>
            </form>
            {savedReadings && <p className="save-confirmation" role="status"><Icon name="check" size={14} /> Your readings are reflected in this local demo view.</p>}
          </section>

          <footer className="page-footer"><a className="footer-brand" href="#overview"><BrandMark /> agroqil</a><span>From scattered farm data to timely, verifiable actions.</span><span className="footer-note">Prototype · Sample data · Not for operational decisions</span></footer>
        </div>
      </main>
    </div>
  )
}

export default App
