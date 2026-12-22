import { projects } from "@/content/projects"
import ContactForm from "@/components/ContactForm"
import SiteFooter from "@/components/SiteFooter"
import ContactMotion from "@/components/ContactMotion"
import s from "./Contact.module.css"

const TILES = 24
const STEP = 7

function wallTiles() {
  const tiles = []
  for (let i = 0; i < TILES; i++) {
    tiles.push(projects[(i * STEP) % projects.length])
  }
  return tiles
}

export default function Contact({ lang, text, footerText, nav }) {
  const tiles = wallTiles()

  return (
    <section id="contact" className={s.contact} data-theme="blue">
      <div className={s.stage} data-contact-stage>
        <div className={s.wallWrap} aria-hidden="true">
          <div className={s.wallLean} data-wall-lean>
            <div className={s.wall} data-wall>
              {tiles.map((project, index) => (
                <div key={index} className={s.tile} data-tile>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={"/wall/" + project.slug + ".webp"} alt="" loading="lazy" decoding="async" className={s.tileImage} />
                </div>
              ))}
            </div>
          </div>
          <p className={"display " + s.banner} data-wall-banner>
            {text.heading[0]}
            <br />
            {text.heading[1]}
          </p>
        </div>
        <div className={s.shade} aria-hidden="true" data-shade />

        <div className={s.card} data-contact-card>
          <span className={s.cardBack} aria-hidden="true" data-card-back />
          <h2 className={"display " + s.head} data-contact-head>
            {text.heading[0]}
            <br />
            {text.heading[1]}
          </h2>
          <div className={s.body} data-contact-body>
            <p className="body-text">{text.intro}</p>
            <ContactForm text={text} />
          </div>
        </div>

        <SiteFooter lang={lang} text={footerText} nav={nav} className={s.foot} />
      </div>
      <ContactMotion />
    </section>
  )
}
