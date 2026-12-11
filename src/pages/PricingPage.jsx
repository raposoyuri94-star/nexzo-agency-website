import { Check } from 'lucide-react';
import { pricingPlans, monthlyPlans } from '../data/pricing';
import { pricingFaqs } from '../data/faqs';
import { formatMoney } from '../features/pricing/estimate';
import EstimateCalculator from '../features/pricing/EstimateCalculator';
import PageIntro from '../components/ui/PageIntro';
import Button from '../components/ui/Button';
import FAQList from '../components/ui/FAQList';

export default function PricingPage() {
  return (
    <>
      <PageIntro
        label="Preços em meticais"
        title={
          <>
            Uma ideia
            <br />
            do investimento
          </>
        }
        description="Estimativas para começar a planear o seu site. O valor final é confirmado numa proposta, depois de conhecermos o que precisa."
      />
      <section className="container pricing-section" aria-label="Preços estimados dos serviços">
        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <article className="pricing-card pricing-featured" key={plan.id}>
              <span className="plan-scope">{plan.scope}</span>
              <h2>{plan.name}</h2>
              <p>{plan.subtitle}</p>
              <div className="plan-price">
                <strong>{formatMoney(plan.min)}</strong>
                <span>a {formatMoney(plan.max)}</span>
              </div>
              <p className="price-frequency">Estimativa por projeto</p>
              <ul className="included-list">
                {plan.includes.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button to={`/contacto?plano=${plan.id}`}>Falar sobre este projeto</Button>
            </article>
          ))}
        </div>
        <p className="pricing-disclaimer">
          Valores de criação por projeto, em MZN. Os planos mensais abaixo são contratados à parte e
          indicam quando o domínio e o alojamento estão incluídos. A proposta define o âmbito, os
          prazos e as condições de pagamento.
        </p>
      </section>
      <section
        className="container pricing-section monthly-plans"
        aria-labelledby="monthly-plans-title"
      >
        <div className="section-heading">
          <div>
            <h2 id="monthly-plans-title">Planos mensais</h2>
            <p className="monthly-intro">
              Manutenção, alojamento e gestão para acompanhar o seu negócio.
            </p>
          </div>
        </div>
        <div className="pricing-grid">
          {monthlyPlans.map((plan) => (
            <article className="pricing-card pricing-featured monthly-plan" key={plan.id}>
              <div className="monthly-plan-heading">
                <span className="plan-scope">Serviço mensal</span>
                {plan.promotion && <span className="plan-promotion">{plan.promotion}</span>}
              </div>
              <h3>{plan.name}</h3>
              <p>{plan.subtitle}</p>
              <div className="plan-price">
                <strong>{formatMoney(plan.price)}</strong>
                <span>por mês</span>
              </div>
              <ul className="included-list">
                {plan.includes.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="monthly-plan-note">{plan.note}</p>
              <Button to={`/contacto?mensal=${plan.id}`}>Pedir este plano</Button>
            </article>
          ))}
        </div>
        <p className="pricing-disclaimer">
          Valores mensais em MZN. As funcionalidades do sistema de gestão e o âmbito da manutenção
          são definidos na proposta.
        </p>
      </section>
      <EstimateCalculator />
      <section className="section container faq-grid">
        <div>
          <span className="section-label">Sobre o orçamento</span>
          <h2>
            O que convém
            <br />
            saber
          </h2>
        </div>
        <FAQList items={pricingFaqs} />
      </section>
    </>
  );
}
