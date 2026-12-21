import { InnovationIcon, PerformanceIcon, DesignIcon } from './Icons'

const cards = [
  {
    icon: <InnovationIcon />,
    title: 'Entendimento real da operação',
    description:
      'Antes de desenhar qualquer tela, mergulhamos na sua rotina para entender gargalos, regras de negócio e prioridades.',
  },
  {
    icon: <DesignIcon />,
    title: 'Design limpo e intuitivo',
    description:
      'Cada interface nasce com foco em clareza e facilidade de uso, sem poluição visual e alinhada à identidade da sua marca.',
  },
  {
    icon: <PerformanceIcon />,
    title: 'Parceria de ponta a ponta',
    description:
      'Você acompanha cada avanço de perto, com comunicação direta, prazos transparentes e suporte contínuo após a entrega.',
  },
]

function About() {
  return (
    <section id="sobre" className="section" aria-labelledby="about-title">
      <div className="container">
        <header className="section__header reveal" data-reveal>
          <h2 id="about-title" className="section__title">Quem é a WaveSync</h2>
          <p className="section__lead">
            Somos um estúdio especializado em criar sistemas sob medida para empresas que precisam
            organizar operações, ganhar agilidade e oferecer uma experiência digital bem-feita.
          </p>
        </header>
        <div className="card-grid card-grid--three">
          {cards.map((card, index) => (
            <article key={card.title} className="info-card reveal" data-reveal style={{ '--i': index }}>
              <div className="info-card__icon" aria-hidden="true">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
