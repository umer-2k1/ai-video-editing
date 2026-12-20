function Card({ card }) {
  return (
    <article className="card">
      <video
        className="card-video"
        src={card.clip}
        poster={card.thumbnail}
        controls
        loop
        muted
        playsInline
      />
      <div className="card-body">
        <div className="card-head">
          <span className="card-id">{card.id}</span>
          <h3 className="card-title">{card.title}</h3>
        </div>
        <div className="card-tags">
          {card.type && <span className="tag tag-type">{card.type}</span>}
          {(card.tags || []).map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        {card.note && <p className="card-note">{card.note}</p>}
        <div className="card-meta">
          <span>{card.sourceProject}</span>
          {card.timestamp && <span>{card.timestamp}</span>}
        </div>
        <a className="full-size" href={card.clip} target="_blank" rel="noreferrer">
          Full size
        </a>
      </div>
    </article>
  )
}

export default Card
