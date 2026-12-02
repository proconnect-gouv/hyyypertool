//

import type { HyyyperDayProps } from "#src/ui/hyyyperdays";

//

const SUNLIGHT_CSS = `
.hyyyperday-sunlight {
  & .sky {
    height: 100%;
    inset: 0;
    pointer-events: none;
    position: fixed;
    width: 100%;
    z-index: -1;
  }

  & .headline {
    font-size: min(13.5vw, 20vh);
    line-height: 1;
  }

  &[data-painted] .title { visibility: hidden; }

  & .title {
    background-clip: text;
    background-image: linear-gradient(
      90deg,
      hsl(0 90% 60%),
      hsl(120 90% 45%),
      hsl(240 90% 60%),
      hsl(360 90% 60%)
    );
    color: transparent;
  }

  :where(.dark) & .title { text-shadow: 0 0 0.25em rgb(0 0 0 / 0.9); }
}

main:has(.hyyyperday-sunlight) {
  justify-content: space-evenly;
}

@media (min-width: 768px) and (min-height: 640px) {
  main:has(.hyyyperday-sunlight) > div:has(form) {
    zoom: 1.5;
  }
}

:where(.dark) main:has(.hyyyperday-sunlight) a {
  text-shadow: 0 0 0.4em rgb(0 0 0 / 0.95);
}
`;

//

export default function Sunlight({ assets_path, nonce }: HyyyperDayProps) {
  return (
    <div class="hyyyperday-sunlight">
      <style dangerouslySetInnerHTML={{ __html: SUNLIGHT_CSS }} nonce={nonce} />
      <canvas aria-hidden="true" class="sky"></canvas>
      <div aria-hidden="true" class="headline font-bold">
        <span class="title">Hyyypertool</span>
      </div>
      <script
        nonce={nonce}
        src={`${assets_path}/ui/hyyyperdays/2026/11/24/sunlight.client.js`}
        type="module"
      ></script>
    </div>
  );
}
