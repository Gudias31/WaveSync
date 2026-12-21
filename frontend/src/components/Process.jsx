const steps = [
  {
    title: 'Diagnóstico',
    description:
      'Entendemos sua operação, objetivos e gargalos para definir exatamente o que o sistema precisa resolver.',
    result: 'escopo, prazo e proposta por escrito.',
  },
  {
    title: 'Design sob medida',
    description:
      'Desenhamos o fluxo e o visual das telas com foco em clareza e usabilidade, validando tudo com você antes de construir.',
    result: 'telas e fluxos aprovados.',
  },
  {
    title: 'Construção transparente',
    description:
      'Avançamos em etapas organizadas, com prévias navegáveis para você acompanhar, testar e ajustar durante o caminho.',
    result: 'entregas contínuas para validação.',
  },
  {
    title: 'Implantação e evolução',
    description:
      'Colocamos o sistema em funcionamento junto com a sua equipe e seguimos por perto para dar suporte e evoluir o produto.',
    result: 'operação rodando com acompanhamento.',
  },
]

function Process() {
  return (
    <section id="processo" className="section" aria-labelledby="process-title">
      <div className="container">
        <header className="section__header reveal" data-reveal>
          <h2 id="process-title" className="section__title">Como trabalhamos</h2>
          <p className="section__lead">
            Cada etapa termina com algo concreto para você aprovar, então o projeto nunca avança no
            escuro.
          </p>
        </header>
        <ol className="process__list">
          {steps.map((step, index) => (
            <li key={step.title} className="process-step reveal" data-reveal style={{ '--i': index }}>
              <span className="process-step__num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="process-step__body">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="process-step__result">
                  <strong>Resultado:</strong> {step.result}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Process
