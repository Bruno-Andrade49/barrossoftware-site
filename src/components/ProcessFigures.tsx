export const figures = [
  () => (
    <svg viewBox="0 0 320 190" focusable="false">
      <rect className="sw draw" pathLength={100} x="70" y="18" width="180" height="154" rx="3"/>
      <text x="84" y="40" className="w fade">Escopo do projeto</text>
      <line className="s draw" pathLength={100} x1="84" y1="50" x2="236" y2="50"/>
      <text x="84" y="70">Objetivo</text><rect className="bar grow" x="150" y="64" width="86" height="5"/>
      <text x="84" y="88">Público</text><rect className="bar grow" x="150" y="82" width="64" height="5"/>
      <text x="84" y="106">Funções</text><rect className="bar grow" x="150" y="100" width="78" height="5"/>
      <line className="s draw" pathLength={100} x1="84" y1="118" x2="236" y2="118"/>
      <text x="84" y="138">Prazo</text><text x="236" y="138" textAnchor="end" className="r fade">Definido</text>
      <text x="84" y="156">Preço</text><text x="236" y="156" textAnchor="end" className="r fade">Fechado</text>
      <line className="s" x1="20" y1="18" x2="20" y2="172"/><line className="s" x1="16" y1="18" x2="24" y2="18"/><line className="s" x1="16" y1="172" x2="24" y2="172"/>
      <text x="16" y="100" transform="rotate(-90 16 100)" textAnchor="middle">A4</text>
    </svg>
  ),
  () => (
    <svg viewBox="0 0 320 190" focusable="false">
      <g><rect className="sw draw" pathLength={100} x="22" y="34" width="62" height="120" rx="8"/><rect className="bar up" x="32" y="50" width="42" height="26"/><rect className="bar grow" x="32" y="84" width="30" height="5"/><rect className="bar grow" x="32" y="94" width="40" height="5"/><text x="53" y="172" textAnchor="middle">Início</text></g>
      <g><rect className="sw draw" pathLength={100} x="129" y="34" width="62" height="120" rx="8"/><rect className="bar up" x="139" y="50" width="42" height="40"/><rect className="bar grow" x="139" y="98" width="36" height="5"/><rect className="fill grow" x="139" y="130" width="42" height="10" rx="5"/><text x="160" y="172" textAnchor="middle">Produto</text></g>
      <g><rect className="sw draw" pathLength={100} x="236" y="34" width="62" height="120" rx="8"/><rect className="bar grow" x="246" y="50" width="42" height="8"/><rect className="bar grow" x="246" y="64" width="42" height="8"/><rect className="bar grow" x="246" y="78" width="42" height="8"/><rect className="fill grow" x="246" y="130" width="42" height="10" rx="5"/><text x="267" y="172" textAnchor="middle">Pedido</text></g>
      <path className="sr draw" pathLength={100} d="M86 94 H126"/><path className="sr fade" d="M121 90 l5 4 -5 4"/>
      <path className="sr draw" pathLength={100} d="M193 94 H233"/><path className="sr fade" d="M228 90 l5 4 -5 4"/>
      <text x="22" y="22">Fluxo de telas</text><text x="298" y="22" textAnchor="end" className="r fade">Aprovado</text>
    </svg>
  ),
  () => (
    <svg viewBox="0 0 320 190" focusable="false">
      <text x="22" y="26">Entregas</text><text x="298" y="26" textAnchor="end">teste.seuprojeto.com.br</text>
      <line className="s" x1="40" y1="44" x2="40" y2="170"/>
      <line className="sr draw" pathLength={100} x1="40" y1="44" x2="40" y2="170"/>
      <g className="fade"><circle cx="40" cy="58" r="4" className="fill"/><text x="56" y="61" className="w">Versão 0.1</text><text x="298" y="61" textAnchor="end">Primeiras telas</text></g>
      <g className="fade"><circle cx="40" cy="92" r="4" className="fill"/><text x="56" y="95" className="w">Versão 0.2</text><text x="298" y="95" textAnchor="end">Pedidos</text></g>
      <g className="fade"><circle cx="40" cy="126" r="4" className="fill"/><text x="56" y="129" className="w">Versão 0.3</text><text x="298" y="129" textAnchor="end">Pagamento</text></g>
      <g className="fade"><circle cx="40" cy="160" r="4" fill="var(--c-void)" stroke="var(--c-ash)"/><text x="56" y="163">Próxima</text><text x="298" y="163" textAnchor="end">Em teste com você</text></g>
    </svg>
  ),
  () => (
    <svg viewBox="0 0 320 190" focusable="false">
      <rect className="sw draw" pathLength={100} x="22" y="20" width="276" height="150" rx="4"/>
      <line className="s" x1="22" y1="42" x2="298" y2="42"/>
      <circle cx="34" cy="31" r="3" className="fill"/><text x="44" y="34" className="w">seuprojeto.com.br</text><text x="288" y="34" textAnchor="end" className="r fade">No ar</text>
      <text x="36" y="64">Disponibilidade</text>
      <g>
      <rect className="bar up" x="36" y="80" width="8" height="40"/><rect className="bar up" x="48" y="80" width="8" height="40"/><rect className="bar up" x="60" y="80" width="8" height="40"/><rect className="bar up" x="72" y="80" width="8" height="40"/><rect className="bar up" x="84" y="80" width="8" height="40"/><rect className="bar up" x="96" y="80" width="8" height="40"/><rect className="bar up" x="108" y="80" width="8" height="40"/><rect className="bar up" x="120" y="80" width="8" height="40"/><rect className="bar up" x="132" y="80" width="8" height="40"/><rect className="fill up" x="144" y="80" width="8" height="40"/>
      </g>
      <line className="s" x1="170" y1="58" x2="170" y2="156"/>
      <text x="184" y="64">Equipe</text><text x="290" y="64" textAnchor="end" className="w fade">Treinada</text>
      <text x="184" y="92">Suporte</text><text x="290" y="92" textAnchor="end" className="w fade">Ativo</text>
      <text x="36" y="150">Publicado</text><rect className="fill grow" x="36" y="156" width="116" height="2"/>
    </svg>
  ),
];
