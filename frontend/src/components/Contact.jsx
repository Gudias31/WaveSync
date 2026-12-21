import { CheckIcon, MailIcon, WhatsAppIcon } from './Icons'
import { trackConversion } from '../lib/analytics'
import { EMAIL, WHATSAPP_URL } from '../lib/contact'

const reassurances = [
  'Sem compromisso: você decide depois de ver escopo, prazo e valor',
  'Atendimento direto com quem projeta e acompanha a sua entrega',
]

function Contact() {
  return (
    <section id="contato" className="section section--cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-banner reveal" data-reveal>
          <div className="cta-banner__content">
            <h2 id="cta-title" className="cta-banner__title">Vamos conversar sobre o seu projeto</h2>
            <p className="cta-banner__text">
              Conte o que você precisa estruturar ou melhorar — seja um sistema interno, plataforma,
              aplicativo, automação ou site. Respondemos com escopo, prazo e valor por escrito.
            </p>
            <ul className="cta-banner__reassurance">
              {reassurances.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="cta-banner__hint">Atendimento em português, de forma remota.</p>
          </div>
          <div className="cta-banner__actions">
            <a
              href={WHATSAPP_URL}
              className="btn btn--whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion('whatsapp', 'secao_contato')}
            >
              <WhatsAppIcon />
              <span>Falar no WhatsApp</span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="btn btn--email"
              onClick={() => trackConversion('email', 'secao_contato')}
            >
              <MailIcon />
              <span>{EMAIL}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
