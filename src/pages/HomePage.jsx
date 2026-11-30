import { Link } from 'react-router';
import { Globe2, Code2, Monitor } from 'lucide-react';
import { projects } from '../data/projects';
import Button from '../components/ui/Button';
import ProjectVisual from '../components/projects/ProjectVisual';
import ProjectGrid from '../components/projects/ProjectGrid';
import ServiceList from '../components/sections/ServiceList';
import ContactBanner from '../components/sections/ContactBanner';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-stage">
          <div className="hero-copy">
            <p className="availability">Estúdio de design e desenvolvimento web</p>
            <h1 tabIndex={-1}>
              Grandes ideias.
              <br />
              Sites à altura.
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
          <div className="hero-work">
            <Link
              className="hero-featured-project"
              to="/projetos/morrow-coffee"
              aria-label="Conhecer o projeto Morrow Coffee"
            >
              <div className="hero-project-preview">
                <ProjectVisual project={projects[0]} eager />
              </div>
              <div className="hero-project-caption">
                <strong>Morrow Coffee</strong>
                <span>Design e desenvolvimento</span>
              </div>
            </Link>
            <Link
              className="hero-secondary-project"
              to="/projetos/hair-kulture"
              aria-label="Conhecer o projeto Hair Kulture"
            >
              <ProjectVisual project={projects[1]} eager />
              <span>Hair Kulture · Loja online</span>
            </Link>
          </div>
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
      <section className="section container">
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
      <section className="section surface-section">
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
