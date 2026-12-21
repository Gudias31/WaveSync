import { ArrowRight, CheckIcon } from './Icons'
import WaveStage from './WaveStage'

const commitments = [
  'Feito sob medida para a rotina da sua empresa',
  'Design limpo, intuitivo e sem poluição visual',
  'Acompanhamento próximo da ideia à evolução',
]

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <WaveStage className="hero__wave" />
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 id="hero-title" className="hero__title">
            Sistemas e plataformas sob medida para a sua operação
          </h1>
          <p className="hero__subtitle">
            Projetamos e construímos sistemas de gestão, plataformas web, aplicativos, automações e
            sites — com design limpo, pensado para quem usa todos os dias e acompanhamento
            contínuo.
          </p>
          <div className="hero__actions">
            <a href="#contato" className="btn btn--primary">
              <span>Solicitar orçamento</span>
              <ArrowRight />
            </a>
            <a href="#processo" className="btn btn--secondary">
              <span>Ver como trabalhamos</span>
            </a>
          </div>
          <ul className="hero__commitments">
            {commitments.map((item) => (
              <li key={item} className="hero__commitment">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero
