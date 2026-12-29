import { useEffect } from 'react';
import { SectionLink } from '../components/SectionLink';
import { routes } from '../data/site';
import { SiteLayout } from '../layout/SiteLayout';
import { HomePage } from './HomePage';

const legacyPaths: Record<string, string> = {
  '/inicio': routes.inicio,
  '/servicios': routes.servicios,
  '/equipo': routes.equipo,
  '/proyectos': routes.proyectos,
  '/preguntas-frecuentes': routes.preguntasFrecuentes,
  '/contacto': routes.contacto,
};

export function App() {
  const path = window.location.pathname;
  const redirect = legacyPaths[path];

  useEffect(() => {
    if (redirect) window.location.replace(redirect);
  }, [redirect]);

  if (redirect) return null;
  if (path !== '/') {
    return (
      <SiteLayout>
        <main className="not-found" id="contenido">
          <h1>Página no encontrada</h1>
          <p>La dirección que buscas no existe.</p>
          <SectionLink className="button" to={routes.inicio}>Volver al inicio</SectionLink>
        </main>
      </SiteLayout>
    );
  }

  return <SiteLayout><HomePage /></SiteLayout>;
}
