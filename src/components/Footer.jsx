import { memo, useState } from 'react';
export const Footer = memo(function Footer() {
  const [sent, setSent] = useState(false);
  return <footer className="footer" id="oath"><div className="container"><div className="footer__box"><div><p className="hero__eyebrow">Keep the legend alive</p><h2 className="section-heading">The next tale awaits.</h2><p className="hero__desc">Receive a missive when a new chapter is forged.</p></div><form className="footer__form" onSubmit={e => { e.preventDefault(); setSent(true); }}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" className="footer__input" type="email" placeholder="Your email address" required /><button className="btn-primary" type="submit">{sent ? 'You are inscribed' : 'Join the chronicle'}</button></form></div><p className="footer__copy">© {new Date().getFullYear()} BLADELORE · Six blades, six eternal tales.</p></div></footer>;
});
