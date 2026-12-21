import { Layers, MonitorIcon, SmartphoneIcon, CpuIcon, GlobeIcon, WrenchIcon } from './Icons'

const services = [
  {
    icon: <Layers size={24} />,
    title: 'Sistemas de gestão sob medida',
    description:
      'Ferramentas internas para controle de processos, pedidos, estoque, financeiro e equipes, moldadas ao fluxo real da sua operação.',
    meta: 'Inclui: levantamento completo da rotina',
  },
  {
    icon: <MonitorIcon />,
    title: 'Plataformas e painéis web',
    description:
      'Portais corporativos, áreas de clientes e painéis gerenciais claros para acompanhar indicadores e tomar decisões com agilidade.',
    meta: 'Inclui: acesso organizado por perfil de uso',
  },
  {
    icon: <SmartphoneIcon />,
    title: 'Aplicativos desktop e mobile',
    description:
      'Soluções rápidas e confiáveis para o uso diário no computador ou no celular, mantendo sua equipe produtiva onde estiver.',
    meta: 'Inclui: experiência adaptada a cada tela',
  },
  {
    icon: <CpuIcon />,
    title: 'Automações e integrações',
    description:
      'Eliminamos tarefas manuais repetitivas conectando processos, planilhas e sistemas que a sua empresa já utiliza.',
    meta: 'Inclui: mapeamento dos fluxos prioritários',
  },
  {
    icon: <GlobeIcon />,
    title: 'Sites e páginas institucionais',
    description:
      'Presença digital profissional, leve e bem estruturada para apresentar sua marca, seus produtos e gerar novos contatos.',
    meta: 'Inclui: identidade alinhada à sua marca',
  },
  {
    icon: <WrenchIcon />,
    title: 'Evolução e acompanhamento',
    description:
      'Suporte próximo após o lançamento, com melhorias contínuas e novas funcionalidades conforme o seu negócio cresce.',
    meta: 'Inclui: canal direto com nossa equipe',
  },
]

function Services() {
  return (
    <section id="servicos" className="section section--tint" aria-labelledby="services-title">
      <div className="container">
        <header className="section__header reveal" data-reveal>
          <h2 id="services-title" className="section__title">O que desenvolvemos</h2>
          <p className="section__lead">
            Sistemas completos, plataformas, aplicativos, automações e sites — tudo projetado sob
            medida para o jeito que a sua empresa trabalha.
          </p>
        </header>
        <div className="card-grid card-grid--services">
          {services.map((service, index) => (
            <article key={service.title} className="info-card service-card reveal" data-reveal style={{ '--i': index }}>
              <div className="info-card__icon" aria-hidden="true">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <p className="service-card__meta">{service.meta}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
