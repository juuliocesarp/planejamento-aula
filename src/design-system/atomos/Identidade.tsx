/** Átomos de identidade: avatar, etiqueta de disciplina e imã. */
import { disc, type Perfil } from '../../data/base';
import type { DiscId } from '../../data/tipos';

export function Avatar({ perfil, cor, grande }: { perfil: Perfil; cor?: string; grande?: boolean }) {
  return (
    <span className={'avatar' + (grande ? ' lg' : '')} style={{ ['--c' as string]: cor ?? 'var(--ink)' }} aria-hidden>
      {perfil.iniciais}
    </span>
  );
}

export function DiscTag({ d, curto }: { d: DiscId; curto?: boolean }) {
  const x = disc(d);
  return (
    <span className="disc-tag" style={{ ['--c' as string]: `var(${x.cor})` }}>
      <span className="disc-dot" aria-hidden />
      {curto ? x.curto : x.nome}
    </span>
  );
}

/** Imã decorativo que "prende" um cartão no quadro (só aparece no tema Escolar). */
export function Ima({ cor }: { cor?: string }) {
  return <span className="ima" style={cor ? { ['--c' as string]: cor } : undefined} aria-hidden />;
}
