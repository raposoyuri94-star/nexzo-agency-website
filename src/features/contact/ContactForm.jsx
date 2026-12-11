import { useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { site } from '../../config/site';
import { serviceOptions } from '../../data/services';
import Button from '../../components/ui/Button';
import useProjectDraft from './useProjectDraft';
import { createBrief, createEmailLinks } from './projectBrief';

export default function ContactForm() {
  const { search } = useLocation();
  const { form, update, reset } = useProjectDraft(search);
  const [prepared, setPrepared] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState(false);
  const headingRef = useRef(null);
  const links = createEmailLinks(form, site.email);
  const sendsDirectly = Boolean(site.formKey);

  function showStep(update) {
    update();
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  async function submit(event) {
    event.preventDefault();
    if (!sendsDirectly) return showStep(() => setPrepared(true));
    if (event.target.elements.botcheck?.checked) return;
    setSending(true);
    setSendError(false);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.formKey,
          subject: `Pedido de projeto de ${form.name.trim()}`,
          from_name: 'Site Nexzo',
          name: form.name.trim(),
          email: form.email.trim(),
          replyto: form.email.trim(),
          message: createBrief(form),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error('Envio falhou');
      showStep(() => {
        setSent(true);
        reset();
      });
    } catch {
      // Se o envio direto falhar, o visitante pode continuar pelo email.
      showStep(() => {
        setSendError(true);
        setPrepared(true);
      });
    } finally {
      setSending(false);
    }
  }

  function downloadBrief() {
    const url = URL.createObjectURL(
      new Blob([createBrief(form)], { type: 'text/plain;charset=utf-8' }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nexzo-resumo-do-projeto.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  if (sent)
    return (
      <section className="contact-form-panel prepared-email" aria-labelledby="sent-heading">
        <span className="section-label">Pedido enviado</span>
        <h2 id="sent-heading" tabIndex={-1} ref={headingRef}>
          Obrigado! Recebemos o seu pedido
        </h2>
        <p className="email-status" role="status">
          Vamos responder para o seu email em breve, normalmente em 1 a 2 dias úteis.
        </p>
        <div className="form-secondary-actions">
          <button type="button" className="text-button" onClick={() => setSent(false)}>
            Enviar outro pedido
          </button>
        </div>
      </section>
    );

  if (prepared)
    return (
      <section className="contact-form-panel prepared-email" aria-labelledby="prepared-heading">
        <span className="section-label">O próximo passo</span>
        <h2 id="prepared-heading" tabIndex={-1} ref={headingRef}>
          {sendError ? 'Não foi possível enviar o pedido' : 'O seu email está preparado'}
        </h2>
        {sendError && (
          <p role="alert">
            Ocorreu um problema na ligação. Os seus dados estão guardados: envie-os pelo email,
            abaixo.
          </p>
        )}
        <p>
          O destinatário é <strong>{site.email}</strong>. Escolha onde abrir a mensagem, reveja os
          detalhes e confirme o envio nessa aplicação.
        </p>
        <div className="brief-preview">
          <dl>
            <div>
              <dt>Nome</dt>
              <dd>{form.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{form.email}</dd>
            </div>
            <div>
              <dt>Projeto</dt>
              <dd>{serviceOptions.find(({ value }) => value === form.service)?.label}</dd>
            </div>
            <div>
              <dt>Investimento previsto</dt>
              <dd>{form.budget || 'A definir'}</dd>
            </div>
          </dl>
          <p>{form.details}</p>
        </div>
        <p className="email-status" role="status">
          A mensagem ainda não foi enviada.
        </p>
        <div className="email-actions">
          <Button href={links.email}>Abrir aplicação de email</Button>
          <Button href={links.gmail} secondary target="_blank" rel="noopener noreferrer">
            Abrir no Gmail<span className="sr-only"> (abre num novo separador)</span>
          </Button>
        </div>
        <div className="form-secondary-actions">
          <button
            type="button"
            className="text-button"
            onClick={() => {
              setPrepared(false);
              setSendError(false);
            }}
          >
            Editar os detalhes
          </button>
          <button type="button" className="text-button" onClick={downloadBrief}>
            Guardar uma cópia
          </button>
        </div>
      </section>
    );

  return (
    <section className="contact-form-panel" aria-labelledby="contact-form-heading">
      <h2 id="contact-form-heading">Fale-nos do seu projeto</h2>
      <p className="form-intro">
        {sendsDirectly
          ? 'Preencha os detalhes e envie o pedido. Respondemos para o seu email.'
          : 'Preencha os detalhes para preparar um email. O envio é concluído na sua aplicação de email ou no Gmail.'}
      </p>
      <form className="contact-form" onSubmit={submit}>
        {sendsDirectly && (
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: 'none' }}
          />
        )}
        <div className="form-row">
          <label>
            O seu nome
            <input
              name="name"
              value={form.name}
              onChange={update}
              autoComplete="name"
              placeholder="Nome e apelido"
              maxLength={100}
              required
            />
          </label>
          <label>
            Endereço de email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              autoComplete="email"
              placeholder="nome@empresa.com"
              maxLength={254}
              required
            />
          </label>
        </div>
        <label>
          O que tem em mente?
          <select name="service" value={form.service} onChange={update}>
            {serviceOptions.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Investimento previsto (opcional)
          <input
            name="budget"
            value={form.budget}
            onChange={update}
            placeholder="Valor aproximado em meticais, ou a definir"
            maxLength={100}
          />
        </label>
        <label>
          Conte-nos um pouco sobre o projeto
          <textarea
            name="details"
            value={form.details}
            onChange={update}
            placeholder="O que faz o seu negócio e o que gostaria de alcançar com o novo site?"
            rows={5}
            minLength={10}
            maxLength={5000}
            required
          />
        </label>
        <Button type="submit" className="form-submit" disabled={sending}>
          {sendsDirectly ? (sending ? 'A enviar…' : 'Enviar pedido') : 'Preparar email'}
        </Button>
        <p className="form-note">
          {sendsDirectly
            ? `O pedido é enviado para ${site.email}.`
            : `Destinatário: ${site.email}. O rascunho fica apenas neste navegador.`}
        </p>
      </form>
    </section>
  );
}
