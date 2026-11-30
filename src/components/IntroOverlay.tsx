import { basePath } from "@/lib/utils";

/**
 * Animacja wejścia z logo – tylko przy pierwszej stronie w danej wizycie.
 *
 * Zasłona jest w HTML od początku, ale ukryta (display: none). Skrypt INTRO_SCRIPT, uruchamiany
 * przed pierwszym rysowaniem, dodaje klasę „intro-on” do <html>, gdy to pierwsza strona sesji,
 * użytkownik nie ograniczył animacji i nie jest to robot (Script z next/script wykonałby się za późno). Cała animacja jest w CSS (globals.css),
 * strona ładuje się pod spodem, a zasłona po ~1,5 s sama odjeżdża – nie czeka na żadne dane.
 */
const INTRO_SCRIPT = `try{var d=document.documentElement;if(!sessionStorage.getItem('oct-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!/bot|crawl|spider|lighthouse|pagespeed|headless/i.test(navigator.userAgent)){sessionStorage.setItem('oct-intro','1');d.classList.add('intro-on')}}catch(e){}`;

export default function IntroOverlay() {
  const src = `${basePath}/images/logo.webp`;
  return (
    <>
      {/* Zwykły skrypt w treści strony: wykonuje się w trakcie parsowania HTML, czyli przed pierwszym rysowaniem. */}
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <div className="intro" aria-hidden>
      <div className="intro__logo">
        {/* Ten sam plik dwa razy: znak i napis animują się osobno (maski clip-path w CSS). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="intro__icon" src={src} alt="" width={511} height={111} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="intro__text" src={src} alt="" width={511} height={111} />
        <span className="intro__line" />
      </div>
      </div>
    </>
  );
}
