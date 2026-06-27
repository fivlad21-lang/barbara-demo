import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../constants';

export function Instagram() {
  return (
    <section id="instagram">
      <div className="container">
        <div className="insta-header fade-up">
          <p className="section-label">Instagram</p>
          <a
            className="insta-handle"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {INSTAGRAM_HANDLE}
          </a>
        </div>
        <div className="insta-follow fade-up stagger-1">
          <a
            href={INSTAGRAM_URL}
            className="btn btn-follow"
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
