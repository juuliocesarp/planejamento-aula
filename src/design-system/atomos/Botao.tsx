import type { ButtonHTMLAttributes } from 'react';

export type VarianteBotao = 'padrao' | 'primario' | 'discreto' | 'ia' | 'ia-forte' | 'perigo' | 'perigo-forte';

const CLASSES: Record<VarianteBotao, string> = {
  padrao: '',
  primario: 'primary',
  discreto: 'ghost',
  ia: 'ia',
  'ia-forte': 'ia forte',
  perigo: 'perigo',
  'perigo-forte': 'perigo-forte',
};

export interface BotaoProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** primario: a ação principal da tela (uma por área). ia: ações da IA. perigo: apagar/limpar. */
  variante?: VarianteBotao;
  /** p: dentro de listas e barras de ferramentas. */
  tamanho?: 'm' | 'p';
}

/**
 * Botão. No tema Escolar parece feito de canetão; nos outros, é uma pílula.
 * Escreva o rótulo como verbo + objeto ("Salvar aula"), nunca "OK" ou "Enviar".
 */
export function Botao({ variante = 'padrao', tamanho = 'm', className, type = 'button', ...p }: BotaoProps) {
  const cls = ['btn', CLASSES[variante], tamanho === 'p' ? 'sm' : '', className ?? ''].filter(Boolean).join(' ');
  return <button type={type} className={cls} {...p} />;
}
