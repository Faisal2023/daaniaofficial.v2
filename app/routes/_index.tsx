import type {LinksFunction} from 'react-router';
import type {Route} from './+types/_index';
import landingPageStyles from '~/styles/landingpage.css?url';

export const meta: Route.MetaFunction = () => {
  return [{title: 'Home'}];
};

export const links: LinksFunction = () => [
  {rel: 'stylesheet', href: landingPageStyles},
];

export default function Homepage() {
  return (
    <>
      {/* MidJourney Prompt: Extreme footage of icy Cthulhu horror thing rising out of the shattering ice sinkhole. VHS dystopian documentary footage. Eerie retro science fiction. Dark future photography mixed with 3D Zdzislaw Beksinski. Weird downward angle, vertigo, madness, haunted, demonic. Static, glitches, digital noise. Vibrant colors. --ar 3:2 --raw --profile 71kfooe --stylize 350 */}
      <main className="image-slider" role="region" aria-label="Image carousel" data-image-slider-init>
        <canvas className="webgl-canvas" data-webgl-canvas aria-hidden="true"></canvas>

        {/* Fixed corner and center text */}
        <aside className="corner-text corner-text-top-left" aria-hidden="true">
          <div>ANCIENT</div>
          <div>ONES</div>
          <div>COSMIC</div>
          <div>HORROR</div>
        </aside>

        <aside className="corner-text corner-text-top-right" aria-hidden="true">
          <div>MADNESS</div>
          <div>RISES</div>
        </aside>

        <aside className="corner-text corner-text-bottom-left" aria-hidden="true">
          <div>TENTACLES</div>
          <div>EMERGE</div>
          <div>FROM</div>
          <div>DEPTHS</div>
        </aside>

        <aside className="corner-text corner-text-bottom-right" aria-hidden="true">
          <div>ELDRITCH</div>
          <div>AWAKENS</div>
        </aside>

        <nav className="corner-text corner-text-shortcuts" aria-label="Keyboard shortcuts">
          <p>H - TOGGLE SETTINGS</p>
          <p>1 - DATAMOSH</p>
          <p>2 - PIXEL SORT</p>
          <p>3 - DIGITAL STATIC</p>
          <p>4 - STATIC SWEEP</p>
          <p>5 - GLITCH WIPE</p>
          <p>6 - ANALOG DECAY</p>
          <p>P - CYCLE PRESETS</p>
          <p>+/- INTENSITY</p>
          <p>[ ] SPEED</p>
          <p>R - RESET</p>
        </nav>

        <aside className="corner-text corner-text-center" aria-hidden="true">
          <div>R'LYEH</div>
          <div></div>
          <div>FHTAGN</div>
          <div></div>
          <div></div>
          <div></div>
          <div>CTHULHU</div>
          <div></div>
          <div>THE</div>
          <div>SLEEPER</div>
          <div>STIRS</div>
        </aside>

        <section className="featured-image" data-featured-image>
          <div className="featured-image-wrapper" data-featured-wrapper>
            <img src="https://assets.codepen.io/7558/horror-01.jpg" alt="Awakening Abyss - Eldritch horror scene with cosmic entity emerging from dark abyss" />
          </div>
        </section>

        <header className="slide-text" data-slide-text>
          <div className="slide-number" data-slide-number>
            <span>∅1</span>
          </div>
          <div className="slide-title" data-slide-title>
            <h1>Awakening Abyss</h1>
          </div>
          <div className="slide-description" data-slide-description>
            <p>Eldritch Emergence</p>
          </div>
        </header>

        <div className="slide-paragraph" data-slide-paragraph>
          <div className="slide-paragraph-line" data-paragraph-line-1>
            <span>Archived VHS documentary footage captures the moment</span>
          </div>
          <div className="slide-paragraph-line" data-paragraph-line-2>
            <span>an ancient cosmic entity ruptures frozen silence.</span>
          </div>
        </div>
      </main>
      <script type="module" src="/landingpage/landing.js"></script>
    </>
  );
}
