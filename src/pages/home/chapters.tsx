import { Link } from 'react-router-dom'
import { media, video } from '../../content/media'
import { ResponsiveImage } from '../../components/ResponsiveImage'
import { CallLink, DirectionsLink, ReserveLink } from '../../components/ReserveLinks'
import { LazyVideo } from '../../components/LazyVideo'

/* 03: Elevated Vegetarian Options. Asymmetric editorial layout, no card grid. */
export function ElevatedOptions() {
  return (
    <section className="chapter chapter--options" aria-labelledby="options-title">
      <div className="container grid-12">
        <header className="chapter__head">
          <p className="eyebrow">03 · Elevated Vegetarian Options</p>
          <h2 id="options-title" className="display">
            Elevated, vegetarian, options.
          </h2>
          <p className="chapter__lede">
            From Asian-inspired plates to pizza, desserts and drinks, every dish named here comes from EVO’s own posts.
            Prices and the complete menu have not been published by EVO yet, so the menu page lists only what is
            confirmed.
          </p>
          <Link className="text-link" to="/menu">
            Browse the menu
          </Link>
        </header>
        <figure className="chapter__figure chapter__figure--offset">
          <ResponsiveImage
            image={media.food.twirl}
            sizes="(min-width: 1024px) 34vw, 90vw"
            alt="Tomato-based spaghetti in a white plate, finished with parmesan and fresh basil."
          />
          <figcaption>Tomato-kissed spaghetti, finished with parmesan and fresh basil. EVO post.</figcaption>
        </figure>
      </div>
    </section>
  )
}

/* 05: Culinary Craft. One dominant film, paused off-screen, with a visible play/pause control. */
export function CulinaryCraft() {
  return (
    <section className="chapter chapter--craft" aria-labelledby="craft-title">
      <div className="container">
        <header className="chapter__head chapter__head--wide">
          <p className="eyebrow">05 · Culinary Craft</p>
          <h2 id="craft-title" className="display">
            Crafted to surprise.
          </h2>
        </header>
        <LazyVideo
          className="craft-film"
          mp4={video.craft.mp4}
          webm={video.craft.webm}
          poster={video.craft.poster}
          width={video.craft.width}
          height={video.craft.height}
          label="Film from EVO’s kitchen and dining room, shown without sound."
        />
        <p className="chapter__caption">Footage from EVO’s own posts. No sound, and it pauses when it is off screen.</p>
      </div>
    </section>
  )
}

/* 06: The Art of Sharing. Chilli-red colour and composition contrast, as the brief specifies. */
export function PizzaChapter() {
  return (
    <section className="chapter chapter--pizza" aria-labelledby="pizza-title">
      <div className="container grid-12">
        <div className="chapter__copy">
          <p className="eyebrow">06 · The Art of Sharing</p>
          <h2 id="pizza-title" className="display">
            Made for sharing.
          </h2>
          <p className="chapter__lede">Flamma Pizza: a bold take on flame-fired indulgence, from EVO’s pizza menu.</p>
          <div className="chapter__actions">
            <Link className="btn btn--primary" to="/menu#pizza">
              See the pizza
            </Link>
          </div>
        </div>
        <figure className="chapter__figure chapter__figure--pizza">
          <ResponsiveImage
            image={media.food.pizza}
            sizes="(min-width: 1024px) 46vw, 92vw"
            alt="A flame-fired pizza on a wooden board, with a slice being lifted away."
          />
          <figcaption>Flamma Pizza, EVO post.</figcaption>
        </figure>
      </div>
    </section>
  )
}

/* 07: A Different Kind of Dining. Human-centred footage, no names, no testimonials. */
export function DiningChapter() {
  return (
    <section className="chapter chapter--dining" aria-labelledby="dining-title">
      <div className="container grid-12">
        <header className="chapter__head">
          <p className="eyebrow">07 · A Different Kind of Dining</p>
          <h2 id="dining-title" className="display">
            Good food. Better company.
          </h2>
          <p className="chapter__lede">
            “The conversations get longer.” Shared tables and evenings that run on, as EVO’s own photographs show.
          </p>
        </header>
        <figure className="chapter__figure chapter__figure--left">
          <ResponsiveImage
            image={media.people.date}
            sizes="(min-width: 1024px) 40vw, 92vw"
            alt="Two guests seated at a table by a window, sharing a meal, with teal upholstered chairs."
          />
          <figcaption>Guests in EVO’s dining room. Photographs supplied by EVO; release required before publication.</figcaption>
        </figure>
        <figure className="chapter__figure chapter__figure--right">
          <ResponsiveImage
            image={media.people.family}
            sizes="(min-width: 1024px) 34vw, 92vw"
            alt="A group of guests around a round table, talking and sharing food, with a painted mural behind them."
          />
        </figure>
      </div>
    </section>
  )
}

/* 08: Drinks and Sweet Endings. Two contrasting surfaces: midnight drinks, ivory dessert. */
export function DrinksAndDessert() {
  return (
    <section className="chapter chapter--drinks" aria-labelledby="drinks-title">
      <div className="container grid-12">
        <header className="chapter__head chapter__head--wide">
          <p className="eyebrow">08 · Drinks and Sweet Endings</p>
          <h2 id="drinks-title" className="display">
            Drinks and sweet endings.
          </h2>
        </header>

        <div className="drinks">
          <figure className="drinks__figure">
            <ResponsiveImage
              image={media.people.night}
              sizes="(min-width: 1024px) 36vw, 92vw"
              alt="A guest in a pink top holding a tall iced drink with a lemon wedge, in warm evening light."
            />
          </figure>
          <div className="drinks__list">
            <h3 className="eyebrow">Drinks, as named in EVO’s posts</h3>
            <dl>
              <dt>Don Corleone</dt>
              <dd>A bold blend of California grapes, cranberry and apple.</dd>
              <dt>Ruby Rush Sangria</dt>
              <dd>Fruity, bold and impossible to sip slowly.</dd>
              <dt>Spicy Guava Merry</dt>
              <dd>Guava juice, tabasco, chat masala, pani puri masala, black salt, lemon juice and ice cubes.</dd>
            </dl>
            <Link className="text-link" to="/menu#beverages">
              All beverages
            </Link>
          </div>
        </div>

        <div className="dessert">
          <figure className="dessert__figure">
            <ResponsiveImage
              image={media.dessert.dome}
              sizes="(min-width: 1024px) 32vw, 92vw"
              alt="A glossy chocolate dome dessert on a coral-rimmed plate, with a cream pour over it."
            />
          </figure>
          <div className="dessert__copy">
            <h3 className="display dessert__title">A beautiful ending.</h3>
            <p>Lotus Biscoff Milk Cake, Baklava Cheesecake and No-Bake Salted Chocolate Tart, from EVO’s dessert list.</p>
            <Link className="text-link" to="/menu#desserts">
              See the desserts
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 09: Life at EVO. Real interior photography. No virtual tour, no invented 3D interior. */
export function LifeAtEvo() {
  return (
    <section className="chapter chapter--space" aria-labelledby="space-title">
      <div className="container grid-12">
        <header className="chapter__head">
          <p className="eyebrow">09 · Life at EVO</p>
          <h2 id="space-title" className="display">
            Life at EVO.
          </h2>
          <p className="chapter__lede">Teal seating, warm light and set tables, from EVO’s own interior photography.</p>
          <Link className="text-link" to="/experience">
            Read about the space
          </Link>
        </header>
        <figure className="chapter__figure chapter__figure--wide">
          <ResponsiveImage
            image={media.space.interior}
            sizes="(min-width: 1024px) 60vw, 92vw"
            alt="A table with teal chairs, a water bottle bearing the EVO label, glasses and napkins, set near a bright window."
          />
        </figure>
        <figure className="chapter__figure chapter__figure--small">
          <ResponsiveImage
            image={media.space.mural}
            sizes="(min-width: 1024px) 28vw, 60vw"
            alt="A painted mural of vegetables and fruit on a dark blue wall."
          />
        </figure>
      </div>
    </section>
  )
}

/* 10: Your Table Awaits. Final invitation: real reservation destination, phone and directions. */
export function FinalInvitation() {
  return (
    <section className="chapter chapter--final" aria-labelledby="final-title">
      <div className="final__media" aria-hidden="true">
        <img src={video.craft.poster} alt="" width={video.craft.width} height={video.craft.height} loading="lazy" decoding="async" />
      </div>
      <div className="container final__inner">
        <p className="eyebrow">10 · Your Table Awaits</p>
        <h2 id="final-title" className="display">
          Your table awaits.
        </h2>
        <p className="chapter__lede">Book through District, call the restaurant, or come by in Jayanagar.</p>
        <div className="final__actions">
          <ReserveLink />
          <CallLink />
          <DirectionsLink />
        </div>
      </div>
    </section>
  )
}
