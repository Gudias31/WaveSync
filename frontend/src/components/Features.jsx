const features = [
  {
    title: 'Interfaces pensadas para pessoas',
    description:
      'Visual limpo, hierarquia clara e fluxos objetivos para que sua equipe aprenda rápido e trabalhe sem atrito.',
  },
  {
    title: 'Consistência em cada tela',
    description:
      'Padrão visual bem definido de ponta a ponta, garantindo harmonia no computador, no tablet e no celular.',
  },
  {
    title: 'Agilidade e confiabilidade',
    description:
      'Sistemas leves, estáveis e preparados para lidar com a rotina real da operação sem travamentos.',
  },
  {
    title: 'Contato direto e transparente',
    description:
      'Você conversa diretamente com quem projeta e conduz o seu projeto, sem intermediários nem surpresas.',
  },
]

function Features() {
  return (
    <section id="diferenciais" className="section section--features" aria-labelledby="features-title">
      <div className="container">
        <header className="section__header reveal" data-reveal>
          <h2 id="features-title" className="section__title">
            Design e padrão de entrega
          </h2>
          <p className="section__lead">
            Cuidamos dos detalhes que fazem um sistema ser agradável de usar hoje e confiável para
            crescer amanhã.
          </p>
        </header>
        <ul className="features__list">
          {features.map((feature, index) => (
            <li
              key={feature.title}
              className="feature-item reveal"
              data-reveal
              style={{ '--i': index }}
            >
              <span className="feature-item__mark" aria-hidden="true"></span>
              <div className="feature-item__text">
                <strong>{feature.title}</strong>
                <span>{feature.description}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Features
