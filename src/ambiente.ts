/** Ambiente em que o site está rodando: 'stage' (teste) ou produção. */
export const STAGE = import.meta.env.VITE_AMBIENTE === 'stage';
/**
 * Prefixo das chaves salvas no navegador. O stage fica no mesmo endereço base do
 * site oficial (juuliocesarp.github.io), então usa chaves próprias para não
 * misturar tema, login ou rascunhos com a produção.
 */
export const P = STAGE ? 'stage:' : '';
