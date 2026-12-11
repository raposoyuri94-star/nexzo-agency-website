// Estimativas editoriais iniciais em MZN. Atualizar aqui quando os preços forem revistos.
export const pricingPlans = [
  {
    id: 'essencial',
    name: 'Site essencial',
    subtitle: 'Uma presença simples para começar',
    min: 15000,
    max: 30000,
    service: 'website',
    scope: 'Uma página',
    includes: [
      'Uma página com as secções do negócio',
      'Design para computador e telemóvel',
      'Contactos por email ou redes sociais',
      'Preparação para publicação',
    ],
  },
  {
    id: 'institucional',
    name: 'Site institucional',
    subtitle: 'Espaço para apresentar a sua empresa',
    min: 35000,
    max: 60000,
    service: 'website',
    scope: '3 a 5 páginas',
    featured: true,
    includes: [
      '3 a 5 páginas com navegação independente',
      'Design adaptado à identidade da marca',
      'Formulário de contacto',
      'Metadados e estrutura para pesquisa',
    ],
  },
  {
    id: 'loja',
    name: 'Loja online',
    subtitle: 'Uma base para o seu catálogo',
    min: 55000,
    max: 100000,
    service: 'store',
    scope: 'Catálogo e percursos de compra',
    includes: [
      'Design do catálogo e das páginas de produto',
      'Pesquisa e filtros de produtos',
      'Carrinho e preparação do percurso de compra',
      'Integrações de pagamento definidas na proposta',
    ],
  },
];

export const pricingExtras = { extraPage: { min: 2500, max: 4500 } };

export const monthlyMaintenance = 5000;

export const monthlyPlans = [
  {
    id: 'manutencao-sem-dominio',
    name: 'Manutenção sem domínio',
    price: 4000,
    subtitle: 'Para quem já tem o seu domínio',
    includes: ['Manutenção do site', 'Alojamento (hosting) incluído'],
    note: 'Nome de domínio e respetiva renovação não incluídos.',
  },
  {
    id: 'manutencao-completa',
    name: 'Manutenção completa',
    price: monthlyMaintenance,
    promotion: 'Promoção',
    subtitle: 'O seu site acompanhado num só plano',
    includes: [
      'Manutenção do site',
      'Alojamento (hosting) incluído',
      'Nome de domínio e renovação incluídos',
    ],
    note: 'Preço promocional: hosting, domínio e manutenção por 5 000 MT por mês.',
  },
  {
    id: 'sistema-gestao',
    name: 'Sistema de gestão',
    price: 6500,
    subtitle: 'Para restaurantes e lojas',
    includes: [
      'Sistema de gestão para o seu negócio',
      'Alojamento (hosting) incluído',
      'Nome de domínio e renovação incluídos',
      'Manutenção do sistema incluída',
    ],
    note: 'Tudo incluído: sistema de gestão, hosting, domínio e manutenção.',
  },
];
