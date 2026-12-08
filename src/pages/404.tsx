import React, {useEffect} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/router';
import Layout from '../components/Layout';

/** Página no encontrada (tema Dusk): cielo, mensaje y regreso automático al inicio. */
export default function Custom404() {
  const router = useRouter();

  useEffect(() => {
    // Redirecciona a la página principal después de 4 segundos
    const timeout = setTimeout(() => {
      router.push('/');
    }, 4000);

    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <Layout title="Página no encontrada | Javier Herrera" robotsContent="noindex, follow">
      <div className="d-page">
        <section className="d-sky d-sky--short flex min-h-[100svh] items-center">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-6 py-32 sm:px-8">
            <p className="d-num text-[15px] text-dusk-accent-deep">404</p>
            <h1 className="d-h1 max-w-[640px] text-dusk-ink">Esta página no existe.</h1>
            <p className="max-w-[520px] text-[19px] leading-[1.45] text-dusk-ink-soft">
              Te llevo al inicio en unos segundos.
            </p>
            <div className="pt-2">
              <Link href="/" className="d-btn d-btn--lg d-btn--accent">
                Ir al inicio
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
