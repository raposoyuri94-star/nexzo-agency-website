export const site = {
  name: 'Nexzo',
  email: import.meta.env?.VITE_CONTACT_EMAIL?.trim() || 'nexzoagency@gmail.com',
  origin: import.meta.env?.VITE_SITE_ORIGIN || 'https://raposoyuri94-star.github.io',
  // Chave gratuita de https://web3forms.com: com ela, o formulário envia o pedido diretamente.
  formKey: import.meta.env?.VITE_WEB3FORMS_KEY?.trim() || '',
  basePath: import.meta.env?.BASE_URL || '/',
  instagram: { handle: '@nexzo_agency', url: 'https://www.instagram.com/nexzo_agency/' },
};

export function assetUrl(pathname) {
  return `${site.basePath}${pathname.replace(/^\/+/, '')}`;
}

export function pageUrl(pathname = '/') {
  return `${site.origin}${site.basePath.replace(/\/$/, '')}${pathname}`;
}

// Endereço final de cada página: o alojamento serve as páginas como pastas, com barra final.
export function canonicalUrl(pathname = '/') {
  return pageUrl(pathname === '/' ? '/' : `${pathname.replace(/\/+$/, '')}/`);
}

export const navigation = [
  { to: '/projetos', label: 'Projetos' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/precos', label: 'Preços' },
  { to: '/estudio', label: 'A Nexzo' },
];
