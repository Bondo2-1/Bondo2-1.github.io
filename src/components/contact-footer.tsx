import Image from "next/image";
import {
  ArrowDownIcon, ArrowUpIcon, ArrowUpRightIcon, EnvelopeSimpleIcon,
  GithubLogoIcon, LinkedinLogoIcon, PaperPlaneTiltIcon,
} from "@phosphor-icons/react/ssr";
import { profile } from "@/data/portfolio";
import { MascotEyes } from "./mascot-eyes";
import { CopyEmail } from "./copy-email";

const route = "M285 164 H368 Q405 164 405 127 V86 Q405 62 429 62 H500";

function ContactArt() {
  return (
    <div className="contact-art" data-mascot aria-hidden="true">
      <svg className="mail-route" viewBox="0 0 560 300" fill="none">
        <path d={route} stroke="#302b29" strokeWidth="3" />
        <path d={route} className="mail-signal" pathLength="100" />
      </svg>
      <span className="mail-tile"><PaperPlaneTiltIcon /></span>
      <div className="contact-robot">
        {["body", "hand"].map(layer => (
          <picture key={layer} className={`contact-robot-${layer}`}>
            <source media="(max-width: 767px)" srcSet="/assets/illustrations/contact-robot-480.webp" />
            <Image src="/assets/illustrations/contact-robot-960.webp" width={960} height={720}
              alt="" data-source="Generated with OpenAI image model" />
          </picture>
        ))}
        <MascotEyes />
      </div>
    </div>
  );
}

export function ContactFooter() {
  return (
    <footer id="contact" className="closing" aria-labelledby="contact-title">
      <div className="wrap footer-content">
        <div className="contact-top">
          <div className="contact-copy">
            <p className="period">04 / Contact</p>
            <h2 id="contact-title">Let’s talk<span>.</span></h2>
            <div className="email-row">
              <a className="email-link" href={`mailto:${profile.email}`}>
                <EnvelopeSimpleIcon aria-hidden="true" />
                <span>{profile.email}</span>
                <ArrowUpRightIcon aria-hidden="true" />
              </a>
              <CopyEmail email={profile.email} />
            </div>
          </div>
          <ContactArt />
        </div>
        <div className="contact-actions">
          <a className="btn btn--primary" href={profile.resume} download>
            Download Resume <ArrowDownIcon size={20} aria-hidden="true" />
          </a>
          <div className="profile-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <GithubLogoIcon size={22} aria-hidden="true" />GitHub <ArrowUpRightIcon size={17} aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinLogoIcon size={22} aria-hidden="true" />LinkedIn <ArrowUpRightIcon size={17} aria-hidden="true" />
            </a>
          </div>
          <a className="back-top" href="#top">Back to top <ArrowUpIcon size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
