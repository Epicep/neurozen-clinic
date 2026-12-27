const reviews = [
  {
    quote: 'הטיפול יעיל ומאפשר להתמודד עם מורכבויות החיים בקלילות!',
    url: 'https://maps.app.goo.gl/2YNY3d9dE9AApMWS8',
  },
  {
    quote: 'הוא עדין ונחמד ומשרה אווירה נינוחה על המטופלים.',
    url: 'https://maps.app.goo.gl/k86aoknUxRRzcNpY9',
  },
];

export default function GoogleReviews() {
  return <aside className="google-reviews" aria-labelledby="google-reviews-title">
    <h3 id="google-reviews-title">מה כתבו בביקורות בגוגל</h3>
    <div className="google-reviews-grid">
      {reviews.map(review => <figure key={review.url}>
        <div className="google-reviews-stars" aria-label="דירוג של חמישה כוכבים">★★★★★</div>
        <blockquote>״{review.quote}״</blockquote>
        <figcaption><a href={review.url} target="_blank" rel="noopener noreferrer">לקריאת הביקורת המלאה בגוגל ↗</a></figcaption>
      </figure>)}
    </div>
  </aside>;
}

