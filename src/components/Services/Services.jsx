
import { useLanguage } from "../../context/LanguageContext";
import "./Services.css";

const BOOKSY_URL =
  "https://booksy.com/en-us/1880335_casa-de-fades-barbershop_barber-shop_35253_rock-hill";

function Services() {
  const { t } = useLanguage();

  return (
    <section className="services" id="services">
      <div className="services__inner">
        <header className="services__intro">
          <div className="services__eyebrow">
            <span className="services__eyebrow-line" />
            <span>{t.services.eyebrow}</span>
          </div>

          <div className="services__intro-grid">
            <h2 className="services__heading">
              {t.services.headingTop}
              <br />
              <span>{t.services.headingBottom}</span>
            </h2>

            <div className="services__intro-copy">
              <p>{t.services.intro}</p>

              <a
                className="services__button"
                href={BOOKSY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.services.availability}
              </a>
            </div>
          </div>
        </header>

        <div className="services__offerings">
          {t.services.offerings.map((service) => (
            <article
              className="service-offering"
              key={service.number}
            >
              <div
                className="service-offering__index"
                aria-hidden="true"
              >
                {service.number}
                <span>/</span>
              </div>

              <div className="service-offering__content">
                <h3>{service.name}</h3>

                <div className="service-offering__keywords">
                  {service.keywords.map((keyword, index) => (
                    <span key={index}>
                      {index > 0 && (
                        <span
                          className="service-offering__separator"
                          aria-hidden="true"
                        >
                          /
                        </span>
                      )}
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <p className="service-offering__description">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <footer className="services__booking-note">
          <p>{t.services.pricingNote}</p>

          <a
            className="services__button services__button--dark"
            href={BOOKSY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.services.booksy}
          </a>
        </footer>
      </div>
    </section>
  );
}

export default Services;
