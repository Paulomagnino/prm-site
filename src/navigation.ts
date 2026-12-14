import { getPermalink } from './utils/permalinks';

export const CONTACT = {
  phoneDisplay: '(34) 99236-4839',
  phoneHref: 'tel:+5534992364839',
  whatsapp: '5534992364839',
  email: 'paulomagnino@gmail.com',
};

export const whatsappLink = (text = 'Olá! Vim pelo site da PRM Engenharia e gostaria de mais informações.') =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

/** Rota do Portal do Cliente (aplicação React existente). */
export const PORTAL_LOGIN = '/login';

export const headerData = {
  links: [
    { text: 'Serviços', href: getPermalink('/servicos') },
    { text: 'Rio de Janeiro II', href: getPermalink('/residencial-rio-de-janeiro-ii') },
    { text: 'Sobre', href: getPermalink('/sobre') },
    { text: 'Portal do Cliente', href: getPermalink('/portal-do-cliente') },
    { text: 'Contato', href: getPermalink('/contato') },
  ],
  actions: [{ text: 'Área do Cliente', href: PORTAL_LOGIN, icon: 'tabler:lock', variant: 'primary' as const }],
};

export const footerData = {
  links: [
    {
      title: 'Empresa',
      links: [
        { text: 'Sobre a PRM', href: getPermalink('/sobre') },
        { text: 'Serviços', href: getPermalink('/servicos') },
        { text: 'Residencial Rio de Janeiro II', href: getPermalink('/residencial-rio-de-janeiro-ii') },
        { text: 'Contato', href: getPermalink('/contato') },
      ],
    },
    {
      title: 'Clientes',
      links: [
        { text: 'Portal do Cliente', href: getPermalink('/portal-do-cliente') },
        { text: 'Acessar minha obra', href: PORTAL_LOGIN },
        { text: 'Solicitar orçamento', href: getPermalink('/contato') },
      ],
    },
  ],
  secondaryLinks: [{ text: 'Política de Privacidade', href: getPermalink('/politica-de-privacidade') }],
};
