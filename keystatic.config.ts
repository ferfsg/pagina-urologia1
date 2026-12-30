import { config, fields, singleton } from '@keystatic/core';

const repo = import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO;
const texto = (label: string, multiline = false) => fields.text({ label, multiline });
const imagen = (label: string) =>
  fields.image({ label, directory: 'public/ilustraciones', publicPath: '/ilustraciones/' });
const lista = (label: string) =>
  fields.array(fields.object({ titulo: texto('Título'), detalle: texto('Detalle') }), {
    label,
    itemLabel: (p) => p.fields.titulo.value,
  });

export default config({
  storage: repo ? { kind: 'github', repo } : { kind: 'local' },
  singletons: {
    pagina: singleton({
      label: 'Mi página',
      path: 'src/content/pagina',
      format: { data: 'yaml' },
      schema: {
        nombre: texto('Nombre'),
        cargo: texto('Cargo'),
        presentacion: texto('Presentación', true),
        portada: imagen('Imagen de portada'),
        urgencias: lista('Ve a emergencias'),
        consulta: lista('Pide una consulta'),
        imagenConsulta: imagen('Imagen de la sección de consulta'),
        areas: fields.array(
          fields.object({ titulo: texto('Título'), detalle: texto('Detalle'), imagen: imagen('Ilustración') }),
          { label: 'Áreas de interés', itemLabel: (p) => p.fields.titulo.value },
        ),
        sobre: texto('Sobre mí', true),
        imagenSobre: imagen('Imagen o foto de "Sobre mí"'),
        video: texto('Video (ruta del archivo)'),
        textoVideo: texto('Texto del video', true),
        infografias: fields.array(
          fields.object({ titulo: texto('Título'), imagen: imagen('Infografía') }),
          { label: 'Infografías', itemLabel: (p) => p.fields.titulo.value },
        ),
        galeria: fields.array(
          fields.object({ titulo: texto('Título'), detalle: texto('Detalle'), imagen: imagen('Foto') }),
          { label: 'Galería', itemLabel: (p) => p.fields.titulo.value },
        ),
        ciudad: texto('Ciudad'),
        whatsapp: texto('WhatsApp (solo números, con 591)'),
        instagram: fields.url({ label: 'Instagram' }),
        facebook: fields.url({ label: 'Facebook' }),
      },
    }),
  },
});
