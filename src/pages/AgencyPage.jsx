import { Code2, Monitor, Store } from 'lucide-react';
import PageIntro from '../components/ui/PageIntro';
import ProcessSteps from '../components/sections/ProcessSteps';
import ContactBanner from '../components/sections/ContactBanner';
import Button from '../components/ui/Button';

const areas = [
  {
    icon: Monitor,
    title: 'Sites com identidade',
    description:
      'Design e desenvolvimento de sites que apresentam a sua marca e ajudam os clientes a conhecer o seu negócio.',
  },
  {
    icon: Store,
    title: 'Lojas online',
    description:
      'Catálogos e experiências de compra organizados para apresentar os produtos e facilitar a sua descoberta.',
  },
  {
    icon: Code2,
    title: 'Sistemas de gestão',
    description:
      'Soluções para restaurantes e lojas, com planos mensais que incluem hosting, domínio e manutenção.',
  },
];

export default function AgencyPage() {
  return (
    <>
      <div className="agency-intro">
        <PageIntro
          label="A nossa agência"
          title="Nexzo Agency."
          description="Design, programação e soluções digitais para dar forma ao seu negócio."
        />
      </div>
      <section className="container agency-story" aria-labelledby="agency-story-title">
        <h2 id="agency-story-title">
          O seu negócio tem uma ideia.
          <br />
          Nós ajudamos a torná-la digital.
        </h2>
        <div>
          <p>
            A Nexzo Agency cria sites, lojas online e sistemas de gestão para negócios que querem
            construir ou melhorar a sua presença digital.
          </p>
          <p>
            Juntamos design e programação para criar soluções com a identidade de cada marca.
            Começamos por ouvir o que precisa e organizamos o trabalho do primeiro esboço ao
            lançamento.
          </p>
          <p>
            Depois da entrega, os nossos planos de alojamento e manutenção ajudam a acompanhar o
            site. Para restaurantes e lojas, disponibilizamos também sistemas de gestão num plano
            mensal com tudo incluído.
          </p>
          <Button to="/servicos" secondary>
            Conhecer os serviços
          </Button>
        </div>
      </section>
      <section className="agency-areas section" aria-labelledby="agency-areas-title">
        <div className="container">
          <div className="section-heading">
            <h2 id="agency-areas-title">O que fazemos pelo seu negócio</h2>
          </div>
          <div className="agency-areas-grid">
            {areas.map(({ icon: Icon, title, description }) => (
              <article key={title}>
                <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container agency-leadership" aria-labelledby="agency-ceo-title">
        <div className="agency-ceo-signature">
          <span className="agency-ceo-monogram" aria-hidden="true">
            YR<span>.</span>
          </span>
          <p>
            Programação.
            <br />
            Visão.
            <br />
            Nexzo.
          </p>
        </div>
        <div className="agency-ceo-copy">
          <p className="section-label">Quem está à frente da Nexzo</p>
          <h2 id="agency-ceo-title">Yuri Raposo</h2>
          <p className="agency-ceo-role">CEO e programador</p>
          <p>
            Yuri Raposo é programador e CEO da Nexzo Agency. A programação está no centro do seu
            percurso e do trabalho que a agência apresenta aos seus clientes.
          </p>
          <p>
            Na Nexzo, essa ligação à tecnologia acompanha uma proposta simples: criar soluções
            digitais para os negócios, com atenção ao design, às funcionalidades e à forma como as
            pessoas as utilizam.
          </p>
          <Button to="/contacto">Falar com a Nexzo</Button>
        </div>
      </section>
      <section className="section surface-section">
        <div className="container">
          <div className="section-heading">
            <h2>Da conversa à solução</h2>
          </div>
          <ProcessSteps />
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
