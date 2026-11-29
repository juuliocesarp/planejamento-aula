/**
 * Organismos pesados carregados só quando alguém os abre.
 *
 * O leitor em revista (com as ilustrações e todo o conteúdo pedagógico) e o
 * modo apresentação não entram no carregamento inicial do site. Quem usa estes
 * componentes não precisa saber disso: a interface é a mesma do original.
 */
import { lazy, Suspense, type ComponentProps } from 'react';

const LeitorReal = lazy(() => import('./LeitorRevista').then((m) => ({ default: m.LeitorRevista })));
const ApresentacaoReal = lazy(() => import('./Apresentacao').then((m) => ({ default: m.Apresentacao })));

/** Aviso discreto enquanto o código do organismo chega (normalmente, uma fração de segundo). */
function Abrindo() {
  return (
    <div className="abrindo-camada vidro" role="status">
      Abrindo…
    </div>
  );
}

export function LeitorRevista(props: ComponentProps<typeof LeitorReal>) {
  return (
    <Suspense fallback={<Abrindo />}>
      <LeitorReal {...props} />
    </Suspense>
  );
}

export function Apresentacao(props: ComponentProps<typeof ApresentacaoReal>) {
  return (
    <Suspense fallback={<Abrindo />}>
      <ApresentacaoReal {...props} />
    </Suspense>
  );
}
