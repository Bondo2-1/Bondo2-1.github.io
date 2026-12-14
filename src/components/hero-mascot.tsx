import { CheckIcon, DatabaseIcon, WebhooksLogoIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { heroMascot } from "@/data/portfolio";

const route = "M365 90 H325 Q290 90 290 125 V205 Q290 240 325 240 H402 Q440 240 440 278 V285 H397 Q357 285 357 325 V429 Q357 470 397 470 H440";

const nodes = [
  { Icon: WebhooksLogoIcon, label: "Receive a webhook" },
  { Icon: DatabaseIcon, label: "Save the record" },
  { Icon: CheckIcon, label: "Confirm success" },
];

export function HeroMascot() {
  return (
    <div className="hero-mascot" data-hero-mascot data-enter-media>
      <div className="mascot-art" role="img" aria-label={heroMascot.description}>
        <picture>
          <source media="(max-width: 1023px)" srcSet={heroMascot.smallImage} />
          <Image
            src={heroMascot.image}
            width={1024}
            height={1536}
            alt=""
            className="mascot-body"
            loading="eager"
            fetchPriority="high"
            data-source="Generated with OpenAI image model"
          />
        </picture>
        <span className="mascot-eye mascot-eye--left" aria-hidden="true"><span className="mascot-eyelid"><span className="mascot-pupil" /></span></span>
        <span className="mascot-eye mascot-eye--right" aria-hidden="true"><span className="mascot-eyelid"><span className="mascot-pupil" /></span></span>
      </div>
      <div className="workflow">
        <svg viewBox="0 0 500 600" aria-hidden="true">
          <path d={route} fill="none" stroke="#423d3b" strokeWidth="4" />
          <path d={route} fill="none" className="signal" />
        </svg>
        {nodes.map(({ Icon, label }) => (
          <button key={label} type="button" aria-label={label} className="workflow-node">
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
