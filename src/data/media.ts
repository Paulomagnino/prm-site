// Imagens do site.
// - RENDER: imagem própria da PRM (já hospedada em engenhariaprm.com).
// - Demais: fotos da Unsplash (licença Unsplash, uso livre) usadas como ilustração.
//   Substitua por fotos reais das obras da PRM assim que estiverem disponíveis.

const preview = import.meta.env.PUBLIC_PREVIEW === '1';

export const RENDER = preview
  ? 'https://engenhariaprm.com/assets/hero-DIJgOqVM.png'
  : '/assets/prm-render.webp';

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const PHOTOS = {
  equipeObra: u('1541888946425-d81bb19240f5'), // equipe em canteiro de obras
  estrutura: u('1504307651254-35680f356dfd'), // armação / estrutura vista de cima
  projeto: u('1503387762-592deb58ef4e'), // desenho técnico sobre prancheta
  casaModerna: u('1600585154340-be6161a56a0c'), // casa moderna (ilustrativa)
  interior: u('1600607687939-ce8a6c25118c'), // sala de estar (ilustrativa)
  execucao: u('1589939705384-5185137a7f0f'), // profissional em execução
  armacao: u('1531834685032-c34bf0d84c77'), // armação de ferragens
};
