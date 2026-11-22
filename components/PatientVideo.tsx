'use client';

import { useState } from 'react';

const videoId = 'B7PfPJZ2STI';
const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

export default function PatientVideo() {
  const [playing, setPlaying] = useState(false);

  return <div className="patient-video">
    <div className="patient-video-player">
      {playing ? <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title="עדות מטופל בן 75 על שיקום תפקודי עם פרקינסון מתקדם"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      /> : <button type="button" onClick={() => setPlaying(true)} aria-label="הפעלת עדות הווידאו על פרקינסון מתקדם">
        <img src="/parkinsons-testimonial-poster.jpg" width="1280" height="720" alt="" loading="lazy" decoding="async" />
        <span className="patient-video-play" aria-hidden="true">▶</span>
        <span className="patient-video-duration">1:04</span>
      </button>}
    </div>
    <div className="patient-video-copy">
      <p className="section-kicker">סיפור מהקליניקה · וידאו</p>
      <h3>לחזור לפעולות יומיומיות עם פרקינסון</h3>
      <p>מטופל בן 75 משתף בשינויים שחווה בתנועה, ביכולת לאכול באופן עצמאי ובקול ובדיבור במהלך התהליך הטיפולי.</p>
      <p className="patient-video-note">זו חוויה אישית. מידת התגובה לטיפול משתנה מאדם לאדם.</p>
      <a href={videoUrl} target="_blank" rel="noopener noreferrer">לצפייה ישירה ב־YouTube</a>
    </div>
  </div>;
}
