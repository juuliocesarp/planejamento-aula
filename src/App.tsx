import { P, STAGE } from './ambiente';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { PERFIS, PROJETO, disc, type PerfilId } from './data/base';
import { useStore } from './store/store';
import { Avatar, DiscTag, MODOS, TEMAS, useCamada, usePreferenciasVisuais, type PreferenciasVisuais } from './design-system';
import { Recorte } from './pages/Recorte';
import { Objetivos } from './pages/Objetivos';
import { Conteudos } from './pages/Conteudos';
import { Avaliacao } from './pages/Avaliacao';
import { Justificativa } from './pages/Justificativa';
import { Documento } from './pages/Documento';
import type { PedidoDoc } from './pages/pedido';

// Carregados só quando usados: o documento para imprimir e a documentação do design system.
const DocumentoImpressao = lazy(() => import('./pages/DocumentoImpressao'));
const PaginaDS = lazy(() => import('./design-system/documentacao/PaginaDS'));
const Carregando = ({ texto }: { texto: string }) => (
  <p className="carregando" role="status">
    {texto}
  </p>
);
/** #ds e #ds/... abrem a documentação do design system. */
const ehDocumentacao = (t: string) => t === 'ds' || t.startsWith('ds/');
import { VisaoGeral } from './pages/VisaoGeral';

export type Tela = 'recorte' | 'objetivos' | 'conteudos' | 'avaliacao' | 'justificativa' | 'documento' | 'visao';

const ETAPAS: { id: Tela; nome: string; curto: string }[] = [
  { id: 'recorte', nome: 'Recorte', curto: 'Recorte' },
  { id: 'objetivos', nome: 'Objetivos', curto: 'Objetivos' },
  { id: 'conteudos', nome: 'Conteúdos e aulas', curto: 'Aulas' },
  { id: 'avaliacao', nome: 'Avaliação', curto: 'Avaliação' },
  { id: 'justificativa', nome: 'Justificativa', curto: 'Justific.' },
  { id: 'documento', nome: 'Revisar e gerar documento', curto: 'Documento' },
];

export default function App() {
  const vis = usePreferenciasVisuais(P);
  const s = useStore();
  const [tela, setTela] = useState<string>(() => location.hash.slice(1) || 'conteudos');
  const [doc, setDoc] = useState<PedidoDoc | null>(null);

  // A cor da disciplina de quem está usando vira a cor de destaque do tema Sóbrio.
  useEffect(() => {
    document.documentElement.dataset.disc = s.minhaDisc ?? '';
  }, [s.minhaDisc]);
  useEffect(() => {
    const f = () => setTela(location.hash.slice(1) || 'conteudos');
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  // O documento para imprimir ocupa a tela toda: o botão voltar do celular volta ao sistema.
  useCamada(!!doc, () => setDoc(null));
  useEffect(() => {
    if (doc) scrollTo({ top: 0 });
  }, [doc]);
  const ir = (t: Tela) => {
    location.hash = t;
    scrollTo({ top: 0 });
  };

  // A documentação abre com ou sem login.
  if (ehDocumentacao(tela))
    return (
      <Suspense fallback={<Carregando texto="Abrindo a documentação…" />}>
        <PaginaDS rota={tela} vis={vis} logado={!!s.perfil && !!s.minhaDisc} />
      </Suspense>
    );
  if (!s.perfil) return <Login />;
  if (s.carregando) return <Carregando texto="Carregando o planejamento…" />;
  if (!s.minhaDisc) return <EscolhaFrente />;
  if (doc)
    return (
      <Suspense fallback={<Carregando texto="Montando o documento…" />}>
        <DocumentoImpressao pedido={doc} onVoltar={() => setDoc(null)} />
      </Suspense>
    );

  return (
    <>
      <header className="topbar vidro-atras">
        <div className="topbar-in">
          <div className="marca">
            Revista
            <small className="esconde-mobile">{PROJETO.tema}</small>
          </div>
          <span className="spacer" />
          <EstadoSalvo salvando={s.salvando} erro={!!s.erro} />
          <button className="btn sm" onClick={() => ir('visao')} aria-current={tela === 'visao' ? 'page' : undefined}>
            <span className="so-mobile">Visão geral</span>
            <span className="esconde-mobile">Visão geral do projeto</span>
          </button>
          <MenuPerfil {...vis} />
        </div>
        <nav className="etapas" aria-label="Etapas do plano">
          {ETAPAS.map((e, i) => (
            <button key={e.id} className="etapa" aria-current={tela === e.id ? 'step' : undefined} onClick={() => ir(e.id)}>
              <span className="n">{i + 1}</span>
              <span className="esconde-mobile">{e.nome}</span>
              <span className="curto">
                {e.curto}
              </span>
            </button>
          ))}
        </nav>
      </header>
      {STAGE ? (
        <p className="faixa-stage" role="note">
          <strong>Versão de teste, ainda não aprovada.</strong> O que você fizer aqui fica só neste navegador: o site oficial e as respostas do grupo não mudam.
        </p>
      ) : s.demo && (
        <p className="alerta" style={{ maxWidth: '90rem', margin: '0.6rem auto 0', borderRadius: 0 }}>
          Modo de demonstração: o que você faz fica salvo só neste navegador.
        </p>
      )}
      {s.erro && (
        <p className="alerta" role="alert" style={{ maxWidth: '90rem', margin: '0.6rem auto 0' }}>
          {s.erro}
        </p>
      )}
      <main className="main">
        {tela === 'recorte' && <Recorte ir={ir} />}
        {tela === 'objetivos' && <Objetivos />}
        {tela === 'conteudos' && <Conteudos />}
        {tela === 'avaliacao' && <Avaliacao />}
        {tela === 'justificativa' && <Justificativa />}
        {tela === 'documento' && <Documento onGerar={setDoc} />}
        {tela === 'visao' && <VisaoGeral onGerar={setDoc} />}
      </main>
    </>
  );
}

/**
 * Estado do salvamento sempre à vista (heurística 1 de Nielsen: visibilidade do estado do sistema).
 * Antes ficava só dentro do menu do perfil.
 */
function EstadoSalvo({ salvando, erro }: { salvando: boolean; erro: boolean }) {
  const texto = erro ? 'Não salvo' : salvando ? 'Salvando…' : 'Salvo';
  return (
    <span className={'estado-salvo' + (erro ? ' erro' : salvando ? ' salvando' : '')} role="status" aria-live="polite" title={erro ? 'Vou tentar de novo em instantes' : 'O planejamento é salvo automaticamente'}>
      <span aria-hidden>{erro ? '!' : salvando ? '…' : '✓'}</span>
      <span className="esconde-mobile">{texto}</span>
      <span className="sr so-mobile">{texto}</span>
    </span>
  );
}

function corDoPerfil(p: PerfilId, frentes: { red?: PerfilId; gl?: PerfilId }) {
  const perfil = PERFIS.find((x) => x.id === p)!;
  const d = perfil.disc !== 'port' ? perfil.disc : frentes.red === p ? 'red' : frentes.gl === p ? 'gl' : null;
  return d ? `var(${disc(d).cor})` : 'var(--ink-2)';
}

function Login() {
  const s = useStore();
  const [sel, setSel] = useState<PerfilId | null>(null);
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const senhaRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (sel) senhaRef.current?.focus();
  }, [sel]);
  return (
    <div className="login">
      {STAGE && (
        <p className="faixa-stage" role="note">
          <strong>Versão de teste.</strong> Use o mesmo nome e senha; nada aqui altera o site oficial.
        </p>
      )}
      <div className="login-hero superficie-lousa">
        <div className="thermal-rule" aria-hidden />
        <p className="tema">{PROJETO.tema}</p>
        <p className="muted" style={{ maxWidth: '55ch' }}>
          Planejamento interdisciplinar da revista da {PROJETO.serie}: Física, Geografia, História, Redação, Gramática e Literatura. Trabalho de {PROJETO.disciplinaFaculdade}.
        </p>
        <h1 style={{ fontSize: '1.3rem', marginTop: '1.5rem' }}>Quem está planejando?</h1>
      </div>
      <div>
        <div className="perfis" role="group" aria-label="Perfis">
          {PERFIS.map((p) => (
            <button key={p.id} className="perfil-card" aria-pressed={sel === p.id} onClick={() => setSel(p.id)} style={{ ['--c' as string]: corDoPerfil(p.id, s.frentes) }}>
              <Avatar perfil={p} cor={corDoPerfil(p.id, s.frentes)} grande />
              <strong>{p.nome}</strong>
              <span className="small muted">{p.disc === 'port' ? 'Português' : disc(p.disc).nome}</span>
            </button>
          ))}
        </div>
        {sel && (
          <form
            className="senha-box stack"
            onSubmit={async (e) => {
              e.preventDefault();
              setErro('');
              try {
                await s.entrar(sel, senha);
              } catch (err) {
                setErro((err as Error).message);
              }
            }}
          >
            <label className="field">
              <span>Senha de {PERFIS.find((p) => p.id === sel)!.nome}</span>
              <input ref={senhaRef} className="input" type="password" inputMode="numeric" autoComplete="off" value={senha} onChange={(e) => setSenha(e.target.value)} />
            </label>
            {erro && (
              <p className="alerta" role="alert">
                {erro}
              </p>
            )}
            <div>
              <button className="btn primary" disabled={!senha || s.carregando}>
                {s.carregando ? 'Entrando…' : 'Entrar'}
              </button>
            </div>
          </form>
        )}
        <p className="login-rodape small">
          <a href="#ds">Design system e documentação</a>
        </p>
      </div>
    </div>
  );
}

function EscolhaFrente() {
  const s = useStore();
  const perfil = PERFIS.find((p) => p.id === s.perfil)!;
  const ocupada = (f: 'red' | 'gl') => s.frentes[f] && s.frentes[f] !== s.perfil;
  return (
    <div className="main" style={{ maxWidth: '46rem' }}>
      <div className="thermal-rule" aria-hidden />
      <h1>Olá, {perfil.nome}. Qual frente de Português é sua?</h1>
      <p className="muted">
        Português tem duas frentes, cada uma com calendário e avaliação de 10 pontos próprios. Quem entra primeiro escolhe; a outra fica com a colega.
      </p>
      <div className="grid2" style={{ marginTop: '1rem' }}>
        {(['red', 'gl'] as const).map((f) => (
          <button key={f} className="perfil-card" disabled={!!ocupada(f)} onClick={() => s.escolherFrente(f)} style={ocupada(f) ? { opacity: 0.5 } : undefined}>
            <DiscTag d={f} />
            <span className="small">
              {f === 'red'
                ? 'Gêneros jornalísticos, argumentação, curadoria de fontes e todo o processo editorial da revista.'
                : 'Análise linguística, operadores argumentativos, revisão e a literatura do século XIX.'}
            </span>
            {ocupada(f) && <span className="small">Já escolhida pela colega.</span>}
          </button>
        ))}
      </div>
      <p style={{ marginTop: '1.5rem' }}>
        <button className="btn ghost" onClick={() => s.sair()}>
          Trocar de perfil
        </button>
      </p>
    </div>
  );
}

function MenuPerfil({ tema, setTema, modo, setModo }: PreferenciasVisuais) {
  const s = useStore();
  const [aberto, setAberto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const perfil = PERFIS.find((p) => p.id === s.perfil)!;
  useCamada(aberto, () => setAberto(false));
  useEffect(() => {
    if (!aberto) return;
    const f = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setAberto(false);
    document.addEventListener('click', f);
    return () => document.removeEventListener('click', f);
  }, [aberto]);
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button className="btn ghost sm" onClick={() => setAberto((a) => !a)} aria-expanded={aberto} aria-label="Menu do perfil">
        <Avatar perfil={perfil} cor={`var(${disc(s.minhaDisc!).cor})`} />
      </button>
      {aberto && (
        <div className="menu-pop">
          <div>
            <strong>{perfil.nome}</strong>
            <div>
              <DiscTag d={s.minhaDisc!} />
            </div>
            <span className="small muted">{s.salvando ? 'Salvando…' : 'Tudo salvo'}</span>
          </div>
          <div className="field">
            <span>Tema</span>
            <div className="seg">
              {TEMAS.map((t) => (
                <button key={t.id} aria-pressed={tema === t.id} onClick={() => setTema(t.id)} title={t.descricao}>
                  {t.nome}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <span>Modo</span>
            <div className="seg">
              {MODOS.map((m) => (
                <button key={m.id} aria-pressed={modo === m.id} onClick={() => setModo(m.id)}>
                  {m.nome}
                </button>
              ))}
            </div>
          </div>
          <a className="btn sm ghost" href="#ds" onClick={() => setAberto(false)}>
            Design system e documentação
          </a>
          <button className="btn sm" onClick={() => s.sair()}>
            Sair e trocar de perfil
          </button>
        </div>
      )}
    </div>
  );
}
