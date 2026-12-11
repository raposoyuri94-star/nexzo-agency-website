import { useEffect, useState } from 'react';
import { draftKey, emptyDraft, parseDraft } from './projectBrief';
import { estimateFromSearch, formatRange } from '../pricing/estimate';
import { monthlyPlans } from '../../data/pricing';
import { formatMoney } from '../pricing/estimate';

export default function useProjectDraft(search) {
  const [form, setForm] = useState({ ...emptyDraft });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let draft = { ...emptyDraft };
    try {
      draft = parseDraft(localStorage.getItem(draftKey));
    } catch {
      /* O formulário funciona sem armazenamento. */
    }
    setForm(draft);
    setReady(true);
  }, []);

  useEffect(() => {
    setForm((draft) => {
      const params = new URLSearchParams(search);
      const monthly = monthlyPlans.find((plan) => plan.id === params.get('mensal'));
      if (monthly) {
        const previousDetails = draft.details.startsWith('Tenho interesse no plano ')
          ? draft.details.split('\n\n').slice(1).join('\n\n')
          : draft.details;
        return {
          ...draft,
          service: 'other',
          budget: `${formatMoney(monthly.price)} por mês`,
          details:
            `Tenho interesse no plano ${monthly.name}, por ${formatMoney(monthly.price)} por mês. ${monthly.note}\n\n${previousDetails}`.trim(),
        };
      }
      if (params.has('plano')) {
        const estimate = estimateFromSearch(search);
        const previousDetails = draft.details.startsWith('Tenho interesse no plano ')
          ? draft.details.split('\n\n').slice(1).join('\n\n')
          : draft.details;
        return {
          ...draft,
          service: estimate.plan.service,
          budget: formatRange(estimate),
          details:
            `Tenho interesse no plano ${estimate.plan.name}.${estimate.extraPages ? ` Páginas adicionais: ${estimate.extraPages}.` : ''}\n\n${previousDetails}`.trim(),
        };
      }
      const service = params.get('servico');
      if (['website', 'redesign', 'store', 'other'].includes(service)) return { ...draft, service };
      return draft;
    });
  }, [search]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(draftKey, JSON.stringify(form));
    } catch {
      /* Não impede a preparação do email. */
    }
  }, [form, ready]);

  const update = (event) =>
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const reset = () => setForm({ ...emptyDraft });
  return { form, update, reset };
}
