import { Link } from 'react-router-dom'
import { media, video } from '../content/media'
import { ResponsiveImage } from '../components/ResponsiveImage'
import { LazyVideo } from '../components/LazyVideo'
import { ReserveLink } from '../components/ReserveLinks'
import { usePageMeta } from '../lib/usePageMeta'

/** Experience: the space, the people and the craft, described only from EVO's own imagery. */
export function ExperiencePage() {
  usePageMeta(
    'Experience',
    'The EVO experience in Jayanagar, Bengaluru: teal seating, warm light, shared tables and food made to be enjoyed together.',
    '/experience',
  )
  return (
    <div className="page page--experience">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">Experience</p>
          <h1 className="display">An evening, a table, a plate.</h1>
          <p className="page-lede">
            What you will see at EVO, drawn from the restaurant’s own photographs and films: teal upholstery, warm lighting,
            laid tables and food that comes out one plate at a time.
          </p>
        </header>

        <section className="experience-block experience-block--space" aria-labelledby="exp-space">
          <div className="experience-block__copy">
            <h2 id="exp-space" className="display">
              The space.
            </h2>
            <p>
              Teal seating, wood detail and warm lamps frame the dining room. Tables are set with glasses, water and napkins
              close to hand. A painted mural of vegetables and fruit hangs on one wall.
            </p>
          </div>
          <figure className="experience-block__figure">
            <ResponsiveImage
              image={media.space.interior}
              priority
              sizes="(min-width: 1024px) 56vw, 92vw"
              alt="A table with teal chairs, a water bottle bearing the EVO label, glasses and napkins, set near a bright window."
            />
          </figure>
          <figure className="experience-block__figure experience-block__figure--small">
            <ResponsiveImage
              image={media.space.mural}
              sizes="(min-width: 1024px) 30vw, 70vw"
              alt="A painted mural of vegetables and fruit on a dark blue wall."
            />
          </figure>
        </section>

        <section className="experience-block experience-block--craft" aria-labelledby="exp-craft">
          <div className="experience-block__copy">
            <h2 id="exp-craft" className="display">
              The craft.
            </h2>
            <p>Short films from EVO’s kitchen and bar. They have no sound, and they pause when they leave the screen.</p>
          </div>
          <LazyVideo
            className="experience-block__film"
            mp4={video.craft.mp4}
            webm={video.craft.webm}
            poster={video.craft.poster}
            width={video.craft.width}
            height={video.craft.height}
            label="Film from EVO’s kitchen and bar, shown without sound."
          />
        </section>

        <section className="experience-block experience-block--people" aria-labelledby="exp-people">
          <div className="experience-block__copy">
            <h2 id="exp-people" className="display">
              Good food. Better company.
            </h2>
            <p>
              EVO’s own posts show friends, families and dates sharing plates. The table is the point. Photographs of guests
              are supplied by EVO and need its release before public launch.
            </p>
          </div>
          <figure className="experience-block__figure">
            <ResponsiveImage
              image={media.people.family}
              sizes="(min-width: 1024px) 56vw, 92vw"
              alt="A group of guests around a round table, talking and sharing food, with a painted mural behind them."
            />
          </figure>
        </section>

        <section className="experience-block experience-block--cta" aria-labelledby="exp-cta">
          <div className="experience-block__copy">
            <h2 id="exp-cta" className="display">
              Plan the evening.
            </h2>
            <p>Reserve through District, call the restaurant, or see the visit page for the address and directions.</p>
            <div className="experience-block__actions">
              <ReserveLink />
              <Link className="btn btn--ghost" to="/visit">
                Visit EVO
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
