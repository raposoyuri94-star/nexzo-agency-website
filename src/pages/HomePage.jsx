import { Link } from 'react-router';
import { Globe2, Code2, Monitor } from 'lucide-react';
import { projects } from '../data/projects';
import Button from '../components/ui/Button';
import ProjectShowcase from '../components/projects/ProjectShowcase';
import ProjectGrid from '../components/projects/ProjectGrid';
import ServiceList from '../components/sections/ServiceList';
import ContactBanner from '../components/sections/ContactBanner';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-stage">
          <div className="hero-copy">
            <p className="availability">
              <span className="studio-spark" aria-hidden="true">
                ✳
              </span>
              Estúdio de design e desenvolvimento web
            </p>
            <h1
              className="hero-headline"
              tabIndex={-1}
              aria-label="Grandes ideias. Sites à altura."
            >
              {['Grandes ideias.', 'Sites à altura.'].map((line) => (
                <span className="hero-headline-line" aria-hidden="true" key={line}>
                  {line.split(' ').map((word, index) => (
                    <span className="hero-word-mask" key={word}>
                      <span className="hero-word">{word}</span>
                      {index < line.split(' ').length - 1 ? '\u00a0' : ''}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p>
              O seu negócio tem uma identidade. O seu site também deve ter. Criamos experiências
              digitais à medida, do primeiro esboço ao lançamento.
            </p>
            <div className="hero-actions">
              <Button to="/contacto">Vamos criar algo</Button>
              <Link className="text-button" to="/projetos">
                Ver os projetos
              </Link>
            </div>
            <p className="hero-footnote">
              Design cuidado. Desenvolvimento à medida. Sem complicações.
            </p>
          </div>
          <ProjectShowcase projects={projects} />
        </div>
        <div className="container values-strip">
          <span>Bom design faz bem ao negócio.</span>
          <div>
            <span>
              <Monitor size={16} />
              Design com propósito
            </span>
            <span>
              <Code2 size={17} />
              Desenvolvimento à medida
            </span>
            <span>
              <Globe2 size={16} />
              Para todos os ecrãs
            </span>
          </div>
        </div>
      </section>
      <section className="section container home-work-section">
        <div className="section-heading">
          <div>
            <span className="section-label">O nosso trabalho</span>
            <h2>Ideias que ganharam forma</h2>
          </div>
          <Link className="text-button" to="/projetos">
            Conhecer os projetos
          </Link>
        </div>
        <ProjectGrid projects={projects} />
      </section>
      <section className="section surface-section home-services-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">O que fazemos</span>
              <h2>Do design ao lançamento</h2>
            </div>
            <Link className="text-button" to="/servicos">
              Explorar os serviços
            </Link>
          </div>
          <ServiceList />
          <div className="section-bottom-link">
            <p>Quer ter uma ideia do investimento?</p>
            <Link className="text-button" to="/precos">
              Consultar preços estimados
            </Link>
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
