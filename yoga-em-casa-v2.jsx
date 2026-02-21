import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// SVG YOGA POSE ILLUSTRATIONS
// ============================================================
const Tadasana = ({ c }) => (
  <>
    <circle cx="100" cy="35" r="20" fill={c} opacity="0.9"/>
    <line x1="100" y1="55" x2="100" y2="72" stroke={c} strokeWidth="8" strokeLinecap="round"/>
    <line x1="58" y1="79" x2="142" y2="79" stroke={c} strokeWidth="7" strokeLinecap="round"/>
    <line x1="100" y1="74" x2="100" y2="150" stroke={c} strokeWidth="10" strokeLinecap="round"/>
    <path d="M 60 81 L 50 135 L 48 154" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 140 81 L 150 135 L 152 154" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="78" y1="150" x2="122" y2="150" stroke={c} strokeWidth="8" strokeLinecap="round"/>
    <path d="M 87 153 L 85 220 L 72 230" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 113 153 L 115 220 L 128 230" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </>
);

const CachorroBaixo = ({ c }) => (
  <>
    <circle cx="42" cy="180" r="17" fill={c} opacity="0.9"/>
    <path d="M 56 170 L 32 222" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round"/>
    <path d="M 62 168 L 42 222" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round"/>
    <path d="M 58 160 L 108 68" stroke={c} strokeWidth="10" fill="none" strokeLinecap="round"/>
    <circle cx="108" cy="66" r="11" fill={c} opacity="0.7"/>
    <path d="M 103 76 L 155 170 L 165 222" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 112 74 L 162 168 L 178 222" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="18" y1="230" x2="185" y2="230" stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.3"/>
  </>
);

const GuerreiroI = ({ c }) => (
  <>
    <circle cx="100" cy="28" r="19" fill={c} opacity="0.9"/>
    <line x1="100" y1="47" x2="100" y2="62" stroke={c} strokeWidth="7" strokeLinecap="round"/>
    <path d="M 68 68 L 55 33 L 100 18 L 145 33 L 132 68" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="100" cy="18" r="6" fill={c} opacity="0.6"/>
    <line x1="68" y1="70" x2="132" y2="70" stroke={c} strokeWidth="7" strokeLinecap="round"/>
    <line x1="100" y1="66" x2="100" y2="132" stroke={c} strokeWidth="10" strokeLinecap="round"/>
    <line x1="75" y1="132" x2="125" y2="132" stroke={c} strokeWidth="8" strokeLinecap="round"/>
    <path d="M 84 134 L 72 178 L 65 222" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 65 222 L 48 228" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round"/>
    <path d="M 116 134 L 140 178 L 168 222" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 168 222 L 185 217" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round"/>
  </>
);

const PosturaCrianca = ({ c }) => (
  <>
    <line x1="10" y1="220" x2="190" y2="220" stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.25"/>
    <circle cx="32" cy="183" r="16" fill={c} opacity="0.9"/>
    <path d="M 46 178 Q 82 135 118 148 Q 143 156 152 172 L 158 200 L 168 215" stroke={c} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 168 215 L 182 215" stroke={c} strokeWidth="8" fill="none" strokeLinecap="round"/>
    <path d="M 30 199 L 12 212" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round"/>
    <path d="M 36 202 L 18 214" stroke={c} strokeWidth="5" fill="none" strokeLinecap="round"/>
    <ellipse cx="170" cy="215" rx="14" ry="8" fill={c} opacity="0.4"/>
  </>
);

const Sukhasana = ({ c }) => (
  <>
    <circle cx="100" cy="33" r="20" fill={c} opacity="0.9"/>
    <line x1="100" y1="53" x2="100" y2="67" stroke={c} strokeWidth="7" strokeLinecap="round"/>
    <line x1="64" y1="74" x2="136" y2="74" stroke={c} strokeWidth="7" strokeLinecap="round"/>
    <line x1="100" y1="70" x2="100" y2="138" stroke={c} strokeWidth="9" strokeLinecap="round"/>
    <path d="M 66 76 L 56 118 L 60 150" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 134 76 L 144 118 L 140 150" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 82 140 Q 68 162 65 178 Q 78 188 100 182 Q 122 188 135 178 Q 132 162 118 140" stroke={c} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <ellipse cx="132" cy="177" rx="13" ry="7" fill={c} opacity="0.5" transform="rotate(-15 132 177)"/>
    <ellipse cx="68" cy="177" rx="13" ry="7" fill={c} opacity="0.5" transform="rotate(15 68 177)"/>
    <circle cx="60" cy="152" r="7" fill={c} opacity="0.7"/>
    <circle cx="140" cy="152" r="7" fill={c} opacity="0.7"/>
  </>
);

const Arvore = ({ c }) => (
  <>
    <circle cx="100" cy="30" r="19" fill={c} opacity="0.9"/>
    <line x1="100" y1="49" x2="100" y2="63" stroke={c} strokeWidth="7" strokeLinecap="round"/>
    <path d="M 68 70 L 55 40 L 100 24 L 145 40 L 132 70" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="100" cy="24" r="5" fill={c} opacity="0.6"/>
    <line x1="68" y1="72" x2="132" y2="72" stroke={c} strokeWidth="7" strokeLinecap="round"/>
    <line x1="100" y1="68" x2="100" y2="150" stroke={c} strokeWidth="10" strokeLinecap="round"/>
    <line x1="80" y1="150" x2="120" y2="150" stroke={c} strokeWidth="8" strokeLinecap="round"/>
    <path d="M 88 153 L 87 232" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round"/>
    <path d="M 87 232 L 72 238" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round"/>
    <path d="M 112 152 Q 135 168 124 190 L 100 178" stroke={c} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </>
);

const Cobra = ({ c }) => (
  <>
    <line x1="8" y1="210" x2="192" y2="210" stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.25"/>
    <circle cx="170" cy="115" r="18" fill={c} opacity="0.9"/>
    <path d="M 155 124 L 148 142" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round"/>
    <path d="M 148 140 Q 118 150 88 165 Q 62 178 42 190" stroke={c} strokeWidth="10" fill="none" strokeLinecap="round"/>
    <path d="M 148 142 L 136 178 L 128 202" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 143 140 L 128 172 L 118 202" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <ellipse cx="60" cy="200" rx="24" ry="9" fill={c} opacity="0.45"/>
    <path d="M 40 198 L 15 202" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round"/>
    <path d="M 40 193 L 15 196" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round"/>
  </>
);

const Savasana = ({ c }) => (
  <>
    <line x1="8" y1="215" x2="192" y2="215" stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.2"/>
    <circle cx="100" cy="38" r="22" fill={c} opacity="0.9"/>
    <line x1="100" y1="60" x2="100" y2="75" stroke={c} strokeWidth="8" strokeLinecap="round"/>
    <path d="M 68 80 Q 100 76 132 80 L 134 168 Q 100 174 66 168 Z" fill={c} opacity="0.35"/>
    <path d="M 68 80 Q 100 76 132 80 L 134 168 Q 100 174 66 168 Z" stroke={c} strokeWidth="4" fill="none"/>
    <path d="M 70 90 L 44 108 L 28 152 L 25 178" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 130 90 L 156 108 L 172 152 L 175 178" stroke={c} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 78 170 L 72 220 L 58 228" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 122 170 L 128 220 L 142 228" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </>
);

const POSE_COMPONENTS = { tadasana: Tadasana, cachorro: CachorroBaixo, guerreiro: GuerreiroI, crianca: PosturaCrianca, sukhasana: Sukhasana, arvore: Arvore, cobra: Cobra, savasana: Savasana };

function PoseSVG({ id, color = "#4a8c4a", size = 180, dark = false }) {
  const Component = POSE_COMPONENTS[id];
  if (!Component) return null;
  return (
    <svg viewBox="0 0 200 250" width={size} height={size * 1.25} style={{ filter: `drop-shadow(0 6px 16px ${color}40)`, display: "block" }}>
      <circle cx="100" cy="125" r="96" fill={color} opacity="0.04"/>
      <circle cx="100" cy="125" r="96" fill="none" stroke={color} strokeWidth="0.8" opacity="0.1" strokeDasharray="3 8"/>
      <Component c={color}/>
    </svg>
  );
}

// ============================================================
// POSE DATA
// ============================================================
const POSTURAS = [
  {
    id: "tadasana", nome: "Montanha", sanscrito: "Tadasana", emoji: "🏔️", nivel: "Iniciante",
    duracaoSeg: 60, cor: "#4a8c4a",
    descricao: "A postura fundamental do yoga. Parece simples, mas é a base de todo alinhamento corporal e consciência postural.",
    beneficios: ["Melhora a postura", "Fortalece coxas, joelhos e tornozelos", "Reduz a ansiedade", "Aumenta a consciência corporal"],
    passos: [
      "Fique em pé com os pés juntos ou levemente afastados, alinhados com os quadris.",
      "Distribuía o peso igualmente pelos dois pés, enraizando todos os quatro cantos de cada pé no chão.",
      "Ative levemente as coxas, levantando as rótulas sem tensionar.",
      "Alongue a coluna, imaginando que a coroa da cabeça sobe em direção ao teto.",
      "Relaxe os ombros para baixo e para trás. Abra o peito.",
      "Deixe os braços descansar ao longo do corpo, palmas voltadas para frente.",
      "Respire profunda e uniformemente. Permaneça presente e firme como uma montanha."
    ],
    respiracao: "Inspire e expire lentamente pelo nariz, expandindo o abdômen.",
    precaucoes: "Evite tensionar os joelhos. Não trave as articulações.",
    dica: "Feche os olhos para intensificar a consciência corporal e o equilíbrio."
  },
  {
    id: "cachorro", nome: "Cachorro para Baixo", sanscrito: "Adho Mukha Svanasana", emoji: "🐾", nivel: "Iniciante",
    duracaoSeg: 45, cor: "#3d7a5e",
    descricao: "Uma das posturas mais reconhecidas do yoga. Alonga toda a cadeia posterior do corpo enquanto fortalece os braços.",
    beneficios: ["Alonga isquiotibiais e panturrilhas", "Fortalece braços e ombros", "Alivia dor nas costas", "Energiza o corpo"],
    passos: [
      "Comece a partir de todas as quatro apoios (mãos e joelhos no tapete).",
      "Posicione as mãos levemente à frente dos ombros, com os dedos bem abertos.",
      "Ao expirar, levante os joelhos do chão e empurre os quadris para cima e para trás.",
      "Tente endireitar as pernas sem forçar — joelhos levemente flexionados estão bem.",
      "Pressione as mãos com firmeza no tapete, espalhando os dedos como raízes.",
      "Deixe a cabeça relaxar entre os braços, pescoço solto.",
      "Mantenha os ombros afastados das orelhas e o peito direcionado às coxas."
    ],
    respiracao: "Respire profundamente. A cada expiração, aprofunde o alongamento.",
    precaucoes: "Evite se você tiver síndrome do túnel do carpo ou pressão alta severa.",
    dica: "Se seus calcanhares não chegam ao chão, está tudo bem — o foco é no alongamento da coluna."
  },
  {
    id: "guerreiro", nome: "Guerreiro I", sanscrito: "Virabhadrasana I", emoji: "⚔️", nivel: "Intermediário",
    duracaoSeg: 45, cor: "#5a7a3a",
    descricao: "Postura de força e determinação. Desenvolve equilíbrio, foco e abre completamente o peito e os quadris.",
    beneficios: ["Fortalece pernas e glúteos", "Abre quadris e peito", "Desenvolve foco e determinação", "Melhora o equilíbrio"],
    passos: [
      "Em pé, dê um passo largo para frente com o pé direito (cerca de 1 metro).",
      "Gire o pé de trás levemente para dentro, cerca de 45 graus.",
      "Dobre o joelho da frente a 90 graus, alinhado com o tornozelo.",
      "Quadril voltado para frente — alinhe ambos os ossos do quadril.",
      "Inspire e levante os braços acima da cabeça, palmas voltadas uma para a outra.",
      "Mantenha os ombros relaxados, afastados das orelhas.",
      "Olhe para cima entre as mãos ou mantenha o olhar à frente."
    ],
    respiracao: "Inspire ao subir os braços. Expire ao aprofundar a flexão do joelho.",
    precaucoes: "Cuidado com joelhos. Nunca deixe o joelho ultrapassar o tornozelo.",
    dica: "Imagine que você está sendo puxado pelo teto e enraizado pelo chão simultaneamente."
  },
  {
    id: "crianca", nome: "Postura da Criança", sanscrito: "Balasana", emoji: "🌿", nivel: "Iniciante",
    duracaoSeg: 90, cor: "#6a9a4a",
    descricao: "Postura restaurativa e de descanso. Reconecta você com sua respiração e acalma o sistema nervoso.",
    beneficios: ["Alivia tensão na lombar", "Acalma a mente", "Abre os quadris", "Reduz o estresse e ansiedade"],
    passos: [
      "Ajoelhe-se no tapete com os dedões dos pés juntos e os joelhos afastados na largura dos quadris.",
      "Ao expirar, baixe o tronco entre as coxas.",
      "Estenda os braços à frente de você, palmas voltadas para baixo.",
      "Ou, para variação restaurativa, deixe os braços ao longo do corpo, palmas voltadas para cima.",
      "Deixe a testa repousar no tapete. Relaxe completamente o pescoço.",
      "Respire profundamente, sentindo as costas expandirem a cada inspiração.",
      "Permita que cada expiração o leve mais fundo no relaxamento."
    ],
    respiracao: "Respiração abdominal profunda. Sinta o movimento da barriga contra as coxas.",
    precaucoes: "Coloque uma almofada sob os joelhos se sentir desconforto. Evite em caso de lesão no joelho.",
    dica: "Esta postura pode ser praticada a qualquer momento durante a aula para descansar e resetar."
  },
  {
    id: "sukhasana", nome: "Meditação Sentada", sanscrito: "Sukhasana", emoji: "🧘", nivel: "Iniciante",
    duracaoSeg: 300, cor: "#4a7a8c",
    descricao: "A postura de meditação mais acessível. Cria estabilidade e calma para práticas de respiração e mindfulness.",
    beneficios: ["Acalma a mente", "Melhora a concentração", "Abre quadris", "Alonga a coluna"],
    passos: [
      "Sente-se no tapete com as pernas cruzadas de forma confortável.",
      "Se necessário, sente-se sobre uma almofada para elevar os quadris.",
      "Deixe os joelhos cair naturalmente para os lados.",
      "Alongue a coluna — imagine crescer a partir do topo da cabeça.",
      "Pouse as mãos sobre os joelhos, palmas para cima em gyan mudra (polegar e indicador unidos).",
      "Feche os olhos suavemente. Relaxe o rosto, a mandíbula e os ombros.",
      "Direcione a atenção para a respiração. Apenas observe sem controlar."
    ],
    respiracao: "Respiração natural e consciente. Observe a entrada e saída do ar pelas narinas.",
    precaucoes: "Se os joelhos ficarem mais altos que os quadris, sente-se sobre suporte.",
    dica: "Defina uma intenção para sua prática antes de começar. Uma palavra, uma qualidade que deseja cultivar."
  },
  {
    id: "arvore", nome: "Árvore", sanscrito: "Vrksasana", emoji: "🌳", nivel: "Intermediário",
    duracaoSeg: 60, cor: "#5a8c3a",
    descricao: "Postura de equilíbrio que desenvolve foco, estabilidade e confiança. Como uma árvore: enraizada e ao mesmo tempo flexível.",
    beneficios: ["Melhora o equilíbrio e coordenação", "Fortalece tornozelo e perna de apoio", "Desenvolve foco mental", "Abre os quadris"],
    passos: [
      "Comece na postura da montanha (Tadasana), pés juntos.",
      "Fixe o olhar em um ponto fixo à frente para ajudar no equilíbrio (drishti).",
      "Transfira o peso para o pé esquerdo, enraizando-o firmemente.",
      "Dobre o joelho direito e coloque a planta do pé direito na panturrilha ou na coxa interna esquerda.",
      "NUNCA coloque o pé diretamente no joelho — acima ou abaixo.",
      "Junte as palmas no centro do peito (anjali mudra) ou levante os braços como galhos.",
      "Respire, sorria e permaneça. Cada oscilação faz parte — árvores balançam no vento!"
    ],
    respiracao: "Respiração suave e regular. A cada expiração, enraíze-se mais profundamente.",
    precaucoes: "Tenha uma parede próxima para apoio se necessário. Nunca force o pé contra o joelho.",
    dica: "Experimente fechar os olhos por alguns respirações para intensificar o desafio de equilíbrio."
  },
  {
    id: "cobra", nome: "Cobra", sanscrito: "Bhujangasana", emoji: "🐍", nivel: "Iniciante",
    duracaoSeg: 45, cor: "#7a5a3a",
    descricao: "Retroflexão suave que abre o peito, fortalece a coluna e estimula os órgãos abdominais.",
    beneficios: ["Abre o peito e pulmões", "Fortalece a coluna", "Estimula órgãos abdominais", "Alivia fadiga e estresse"],
    passos: [
      "Deite de bruços com as palmas das mãos ao lado do peito, dedos apontados para frente.",
      "Pernas estendidas, dorso dos pés pressionando o tapete.",
      "Ao inspirar, use os músculos das costas (não os braços!) para levantar a cabeça e o peito.",
      "Os cotovelos podem ficar levemente dobrados — não trave os braços.",
      "Mantenha os ombros longe das orelhas e abra o peito.",
      "Olhe levemente para cima sem comprimir a nuca.",
      "Ao expirar, desça suavemente de volta ao tapete."
    ],
    respiracao: "Inspire para subir, expire para descer. Sincronize cada movimento com a respiração.",
    precaucoes: "Evite se tiver hérnia de disco lombar. Não force além do conforto.",
    dica: "Menos é mais no início. Levante apenas até onde a respiração flui confortavelmente."
  },
  {
    id: "savasana", nome: "Relaxamento Final", sanscrito: "Savasana", emoji: "🌸", nivel: "Iniciante",
    duracaoSeg: 300, cor: "#6a5a8c",
    descricao: "A postura mais importante do yoga — e a mais difícil de verdade. Integra os benefícios de toda a prática.",
    beneficios: ["Integra os benefícios da prática", "Reduz pressão arterial", "Acalma o sistema nervoso", "Melhora o sono"],
    passos: [
      "Deite de costas com as pernas levemente afastadas, pés caindo naturalmente para os lados.",
      "Posicione os braços levemente afastados do corpo, palmas voltadas para cima.",
      "Feche os olhos suavemente.",
      "Faça um escaneamento corporal: relaxe os pés... tornozelos... panturrilhas...",
      "Continue subindo: joelhos... coxas... quadris... abdômen... peito...",
      "Relaxe os ombros... braços... mãos... pescoço... rosto... couro cabeludo.",
      "Permita-se simplesmente ser. Sem fazer. Apenas existir."
    ],
    respiracao: "Deixe a respiração ser completamente natural. Apenas observe sem controlar.",
    precaucoes: "Se você adormecer, tudo bem — seu corpo precisa disso. Use cobertor se sentir frio.",
    dica: "Evite pular esta postura. São nestes momentos de silêncio que a transformação acontece."
  }
];

const SEQUENCIAS = [
  {
    id: "manha", nome: "Prática Matinal", emoji: "🌅", duracao: "20 min", nivel: "Iniciante",
    descricao: "Sequência suave para despertar o corpo e a mente com energia positiva.",
    poses: ["sukhasana", "tadasana", "cachorro", "guerreiro", "arvore", "savasana"]
  },
  {
    id: "forca", nome: "Yoga de Força", emoji: "💪", duracao: "30 min", nivel: "Intermediário",
    descricao: "Sequência dinâmica para fortalecer o corpo e desenvolver resistência.",
    poses: ["tadasana", "guerreiro", "arvore", "cachorro", "cobra", "savasana"]
  },
  {
    id: "relaxamento", nome: "Relaxamento Profundo", emoji: "🌙", duracao: "25 min", nivel: "Todos",
    descricao: "Sequência restaurativa para liberar tensões e acalmar a mente antes de dormir.",
    poses: ["sukhasana", "crianca", "cobra", "crianca", "savasana"]
  }
];

// ============================================================
// BREATHING ANIMATION
// ============================================================
function BreathingGuide({ isActive, tempo = 4 }) {
  const [fase, setFase] = useState("inspire");
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const fases = ["inspire", "segure", "expire", "segure"];
    let faseIdx = 0;
    let tick = 0;
    const total = tempo * 10;
    const interval = setInterval(() => {
      tick++;
      if (tick >= total) { tick = 0; faseIdx = (faseIdx + 1) % fases.length; }
      setFase(fases[faseIdx]);
      setProgresso(tick / total);
    }, 100);
    return () => clearInterval(interval);
  }, [isActive, tempo]);

  const scale = fase === "inspire" ? 0.7 + progresso * 0.3 : fase === "expire" ? 1 - progresso * 0.3 : fase === "segure" && progresso < 0.5 ? 1 : 0.7;
  const labels = { inspire: "Inspire...", segure: "Segure...", expire: "Expire..." };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ position: "relative", width: 100, height: 100 }}>
        <div style={{
          position: "absolute", inset: 0, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(74,140,74,0.3), rgba(74,140,74,0.05))",
          transform: `scale(${scale})`,
          transition: "transform 0.3s ease",
          border: "2px solid rgba(74,140,74,0.4)"
        }}/>
        <div style={{
          position: "absolute", inset: 15, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(74,140,74,0.5), rgba(74,140,74,0.1))",
          transform: `scale(${scale})`, transition: "transform 0.3s ease"
        }}/>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 28 }}>🌬️</span>
        </div>
      </div>
      <span style={{ fontSize: 13, fontWeight: 500, color: "#4a8c4a", letterSpacing: 1 }}>
        {isActive ? labels[fase] : "Clique para iniciar"}
      </span>
    </div>
  );
}

// ============================================================
// TIMER COMPONENT
// ============================================================
function Timer({ segundos, onComplete, isRunning }) {
  const [restante, setRestante] = useState(segundos);
  const ref = useRef(null);

  useEffect(() => { setRestante(segundos); }, [segundos]);

  useEffect(() => {
    if (!isRunning) { clearInterval(ref.current); return; }
    ref.current = setInterval(() => {
      setRestante(p => { if (p <= 1) { clearInterval(ref.current); onComplete?.(); return 0; } return p - 1; });
    }, 1000);
    return () => clearInterval(ref.current);
  }, [isRunning, onComplete]);

  const pct = ((segundos - restante) / segundos) * 100;
  const min = Math.floor(restante / 60);
  const seg = restante % 60;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <svg width="90" height="90" viewBox="0 0 90 90">
        <circle cx="45" cy="45" r="38" fill="none" stroke="rgba(74,140,74,0.15)" strokeWidth="6"/>
        <circle cx="45" cy="45" r="38" fill="none" stroke="#4a8c4a" strokeWidth="6"
          strokeDasharray={`${2 * Math.PI * 38}`}
          strokeDashoffset={`${2 * Math.PI * 38 * (1 - pct / 100)}`}
          strokeLinecap="round" transform="rotate(-90 45 45)"
          style={{ transition: "stroke-dashoffset 1s linear" }}/>
        <text x="45" y="42" textAnchor="middle" fontSize="16" fontWeight="700" fill="#4a8c4a" fontFamily="DM Sans">
          {String(min).padStart(2, "0")}:{String(seg).padStart(2, "0")}
        </text>
        <text x="45" y="58" textAnchor="middle" fontSize="9" fill="#4a8c4a" opacity="0.7" fontFamily="DM Sans">
          restantes
        </text>
      </svg>
    </div>
  );
}

// ============================================================
// AI INSTRUCTOR COMPONENT
// ============================================================
function AIInstrutora({ dark }) {
  const [msgs, setMsgs] = useState([{
    role: "assistant",
    content: "Namastê! 🙏 Sou sua instrutora de yoga virtual. Posso te ajudar com técnicas, posturas, respiração, meditação ou qualquer dúvida sobre sua prática. O que você gostaria de aprender hoje?"
  }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const enviar = async () => {
    if (!input.trim() || loading) return;
    const novaMsg = { role: "user", content: input };
    const novaLista = [...msgs, novaMsg];
    setMsgs(novaLista); setInput(""); setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `Você é uma instrutora de yoga experiente, carinhosa e motivadora chamada Devi. 
Você fala sempre em português brasileiro de forma acolhedora e clara.
Você tem 15 anos de experiência com yoga Hatha, Vinyasa e meditação mindfulness.
Você responde perguntas sobre posturas, técnicas de respiração (pranayama), meditação, filosofia do yoga e bem-estar.
Mantenha respostas concisas mas completas (máximo 3 parágrafos). Use emojis esporadicamente para ser mais expressiva.
Sempre incentive a prática segura, respeitando os limites do corpo.`,
          messages: novaLista.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();
      const resp = data.content?.[0]?.text || "Desculpe, não consegui responder agora. Tente novamente! 🌿";
      setMsgs(p => [...p, { role: "assistant", content: resp }]);
    } catch {
      setMsgs(p => [...p, { role: "assistant", content: "Ops! Problema de conexão. Tente novamente. 🙏" }]);
    }
    setLoading(false);
  };

  const d = dark;
  const bg = d ? "rgba(12,22,14,0.95)" : "rgba(248,253,248,0.95)";
  const msgBg = d ? "rgba(30,52,32,0.8)" : "rgba(74,140,74,0.08)";
  const userBg = "linear-gradient(135deg, #4a8c4a, #2d6e2d)";

  return (
    <div style={{ display: "flex", flexDirection: "column", height: 520, background: bg, border: `1px solid rgba(74,140,74,0.15)`, borderRadius: 20, overflow: "hidden" }}>
      <div style={{ padding: "18px 22px", borderBottom: `1px solid rgba(74,140,74,0.1)`, background: "linear-gradient(135deg, rgba(74,140,74,0.12), rgba(45,110,45,0.06))" }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: "#4a8c4a", fontStyle: "italic" }}>
          🤖 Devi — Instrutora IA
        </div>
        <div style={{ fontSize: 12, opacity: 0.6, marginTop: 2 }}>Tire dúvidas sobre yoga, posturas e meditação</div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "80%", padding: "12px 16px", borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
              background: m.role === "user" ? userBg : msgBg,
              color: m.role === "user" ? "#fff" : (d ? "#e8f0e9" : "#1a2e1a"),
              fontSize: 13.5, lineHeight: 1.6, boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
            }}>
              {m.role === "assistant" && <span style={{ fontSize: 16, marginRight: 6 }}>🧘‍♀️</span>}
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", gap: 6, padding: "12px 16px", background: msgBg, borderRadius: "18px 18px 18px 4px", width: "fit-content" }}>
            {[0,1,2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "#4a8c4a", animation: `bounce 1s ease ${i*0.2}s infinite` }}/>)}
          </div>
        )}
        <div ref={endRef}/>
      </div>

      <div style={{ padding: "14px 18px", borderTop: `1px solid rgba(74,140,74,0.1)`, display: "flex", gap: 10 }}>
        <input
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && enviar()}
          placeholder="Pergunte sobre yoga, respiração, posturas..."
          style={{
            flex: 1, background: d ? "rgba(25,45,27,0.8)" : "#fff",
            border: `1px solid rgba(74,140,74,0.2)`, borderRadius: 50,
            padding: "10px 18px", fontSize: 13, color: d ? "#e8f0e9" : "#1a2e1a",
            outline: "none", fontFamily: "'DM Sans', sans-serif"
          }}
        />
        <button onClick={enviar} disabled={loading}
          style={{ background: "linear-gradient(135deg, #4a8c4a, #2d6e2d)", color: "#fff", border: "none", borderRadius: "50%", width: 44, height: 44, fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          {loading ? "⏳" : "🕊️"}
        </button>
      </div>
    </div>
  );
}

// ============================================================
// POSE DETAIL MODAL
// ============================================================
function PoseDetalhe({ postura, onFechar, dark }) {
  const [passoAtual, setPassoAtual] = useState(0);
  const [timerAtivo, setTimerAtivo] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const d = dark;

  const falar = (texto) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(texto);
      u.lang = 'pt-BR'; u.rate = 0.85; u.pitch = 1.1;
      window.speechSynthesis.speak(u);
    }
  };

  const proximoPasso = () => {
    if (passoAtual < postura.passos.length - 1) {
      const next = passoAtual + 1;
      setPassoAtual(next);
      falar(postura.passos[next]);
    }
  };

  const passAnterior = () => {
    if (passoAtual > 0) { const p = passoAtual - 1; setPassoAtual(p); falar(postura.passos[p]); }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(12px)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      onClick={e => e.target === e.currentTarget && onFechar()}>
      <div style={{
        background: d ? "rgba(8,18,10,0.98)" : "rgba(248,253,248,0.98)",
        border: `1px solid rgba(74,140,74,0.2)`, borderRadius: 28, padding: "0 0 28px",
        width: "100%", maxWidth: 680, maxHeight: "90vh", overflowY: "auto",
        boxShadow: "0 40px 100px rgba(0,0,0,0.4)", animation: "slideUp 0.35s ease"
      }}>
        {/* Header */}
        <div style={{ background: `linear-gradient(135deg, ${postura.cor}20, ${postura.cor}08)`, padding: "24px 28px 20px", borderRadius: "28px 28px 0 0", borderBottom: `1px solid rgba(74,140,74,0.1)` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 32, marginBottom: 4 }}>{postura.emoji}</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 600, color: postura.cor, fontStyle: "italic", lineHeight: 1 }}>{postura.nome}</h2>
              <div style={{ fontSize: 13, opacity: 0.6, marginTop: 3, letterSpacing: 1 }}>{postura.sanscrito}</div>
            </div>
            <button onClick={onFechar} style={{ background: "rgba(74,140,74,0.1)", border: "none", borderRadius: "50%", width: 38, height: 38, cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", color: postura.cor }}>✕</button>
          </div>
          <p style={{ fontSize: 14, opacity: 0.75, marginTop: 14, lineHeight: 1.6 }}>{postura.descricao}</p>
        </div>

        <div style={{ padding: "24px 28px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {/* Left: SVG + Timer + Breathing */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <div style={{ background: d ? "rgba(20,40,22,0.5)" : "rgba(74,140,74,0.05)", borderRadius: 20, padding: "24px 20px", border: `1px solid rgba(74,140,74,0.12)`, display: "flex", justifyContent: "center" }}>
              <PoseSVG id={postura.id} color={postura.cor} size={160}/>
            </div>
            <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
              <Timer segundos={postura.duracaoSeg} isRunning={timerAtivo} key={timerKey} onComplete={() => setTimerAtivo(false)}/>
              <BreathingGuide isActive={timerAtivo}/>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => { setTimerAtivo(!timerAtivo); if(!timerAtivo) falar(postura.respiracao); }}
                style={{ background: timerAtivo ? "rgba(224,90,90,0.15)" : "linear-gradient(135deg, #4a8c4a, #2d6e2d)", color: timerAtivo ? "#e05a5a" : "#fff", border: timerAtivo ? "1px solid rgba(224,90,90,0.3)" : "none", borderRadius: 50, padding: "10px 22px", cursor: "pointer", fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                {timerAtivo ? "⏸ Pausar" : "▶ Iniciar"}
              </button>
              <button onClick={() => { setTimerAtivo(false); setTimerKey(k => k+1); }}
                style={{ background: "none", border: `1px solid rgba(74,140,74,0.25)`, color: postura.cor, borderRadius: 50, padding: "10px 18px", cursor: "pointer", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>
                ↺ Reset
              </button>
            </div>
          </div>

          {/* Right: Steps + Benefits */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Steps */}
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: postura.cor, fontWeight: 600, fontStyle: "italic", marginBottom: 12 }}>Passo a Passo</div>
              <div style={{ background: d ? "rgba(20,40,22,0.5)" : `${postura.cor}08`, borderRadius: 16, padding: "16px 18px", border: `1px solid ${postura.cor}20`, marginBottom: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: postura.cor, marginBottom: 8, opacity: 0.8 }}>Etapa {passoAtual + 1} de {postura.passos.length}</div>
                <div style={{ fontSize: 13.5, lineHeight: 1.65, opacity: 0.9 }}>{postura.passos[passoAtual]}</div>
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
                <button onClick={passAnterior} disabled={passoAtual === 0}
                  style={{ background: "none", border: `1px solid rgba(74,140,74,0.2)`, color: postura.cor, borderRadius: 10, padding: "7px 14px", cursor: "pointer", fontSize: 12, opacity: passoAtual === 0 ? 0.4 : 1, fontFamily: "'DM Sans', sans-serif" }}>← Anterior</button>
                <div style={{ display: "flex", gap: 5 }}>
                  {postura.passos.map((_, i) => (
                    <div key={i} onClick={() => setPassoAtual(i)} style={{ width: 8, height: 8, borderRadius: "50%", background: i === passoAtual ? postura.cor : "rgba(74,140,74,0.2)", cursor: "pointer", transition: "all 0.2s" }}/>
                  ))}
                </div>
                <button onClick={proximoPasso} disabled={passoAtual === postura.passos.length - 1}
                  style={{ background: passoAtual === postura.passos.length - 1 ? "none" : `linear-gradient(135deg, ${postura.cor}, #2d6e2d)`, color: "#fff", border: passoAtual === postura.passos.length - 1 ? `1px solid rgba(74,140,74,0.2)` : "none", borderRadius: 10, padding: "7px 14px", cursor: "pointer", fontSize: 12, opacity: passoAtual === postura.passos.length - 1 ? 0.4 : 1, fontFamily: "'DM Sans', sans-serif" }}>Próximo →</button>
              </div>
            </div>

            {/* Benefits */}
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, color: postura.cor, fontWeight: 600, fontStyle: "italic", marginBottom: 10 }}>✨ Benefícios</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {postura.beneficios.map((b, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, opacity: 0.85 }}>
                    <span style={{ color: postura.cor, fontSize: 16 }}>🌿</span>{b}
                  </div>
                ))}
              </div>
            </div>

            {/* Tip */}
            <div style={{ background: `${postura.cor}12`, border: `1px solid ${postura.cor}20`, borderRadius: 14, padding: "12px 14px" }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: postura.cor, marginBottom: 5 }}>💡 Dica da Instrutora</div>
              <div style={{ fontSize: 12.5, lineHeight: 1.6, opacity: 0.85 }}>{postura.dica}</div>
            </div>

            <button onClick={() => falar(`${postura.nome}. ${postura.passos[passoAtual]}`)}
              style={{ background: "none", border: `1px solid rgba(74,140,74,0.2)`, color: postura.cor, borderRadius: 12, padding: "10px", cursor: "pointer", fontSize: 13, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              🔊 Ouvir instrução atual
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// GUIDED SESSION
// ============================================================
function SessaoGuiada({ sequencia, onFechar, dark }) {
  const poses = sequencia.poses.map(id => POSTURAS.find(p => p.id === id)).filter(Boolean);
  const [poseIdx, setPoseIdx] = useState(0);
  const [timerAtivo, setTimerAtivo] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const [concluidas, setConcluidas] = useState([]);
  const postura = poses[poseIdx];
  const d = dark;

  const avancar = () => {
    if (!concluidas.includes(poseIdx)) setConcluidas(p => [...p, poseIdx]);
    if (poseIdx < poses.length - 1) { setPoseIdx(p => p + 1); setTimerAtivo(false); setTimerKey(k => k+1); }
  };

  const falar = (t) => {
    if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang='pt-BR'; u.rate=0.85; window.speechSynthesis.speak(u); }
  };

  useEffect(() => { falar(`${postura.nome}. ${postura.passos[0]}`); }, [poseIdx]);

  const pctFim = Math.round(((concluidas.length) / poses.length) * 100);

  return (
    <div style={{ position: "fixed", inset: 0, background: d ? "#050d06" : "#f0f7f0", zIndex: 400, overflowY: "auto" }}>
      {/* Top bar */}
      <div style={{ padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", background: d ? "rgba(8,18,10,0.9)" : "rgba(255,255,255,0.8)", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 10 }}>
        <button onClick={() => { window.speechSynthesis?.cancel(); onFechar(); }}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#4a8c4a", fontSize: 14, display: "flex", alignItems: "center", gap: 6, fontFamily: "'DM Sans', sans-serif" }}>
          ← Sair da sessão
        </button>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: "#4a8c4a", fontStyle: "italic" }}>
          {sequencia.emoji} {sequencia.nome}
        </div>
        <div style={{ fontSize: 13, opacity: 0.6 }}>{poseIdx + 1}/{poses.length}</div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: "rgba(74,140,74,0.15)", position: "sticky", top: 57, zIndex: 10 }}>
        <div style={{ height: "100%", background: "linear-gradient(90deg, #4a8c4a, #7bc87b)", width: `${((poseIdx + 1) / poses.length) * 100}%`, transition: "width 0.5s ease" }}/>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
          <div style={{ background: d ? "rgba(20,40,22,0.6)" : "rgba(255,255,255,0.7)", borderRadius: 28, padding: "32px", border: `1px solid rgba(74,140,74,0.12)`, boxShadow: `0 20px 60px ${postura.cor}20`, textAlign: "center" }}>
            <PoseSVG id={postura.id} color={postura.cor} size={220}/>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 30, color: postura.cor, fontWeight: 600, fontStyle: "italic", marginTop: 16 }}>{postura.nome}</h2>
            <p style={{ fontSize: 13, opacity: 0.6, marginTop: 4, letterSpacing: 1 }}>{postura.sanscrito}</p>
          </div>

          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <Timer segundos={postura.duracaoSeg} isRunning={timerAtivo} key={timerKey} onComplete={() => { setTimerAtivo(false); avancar(); }}/>
            <BreathingGuide isActive={timerAtivo}/>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setTimerAtivo(!timerAtivo)}
              style={{ background: timerAtivo ? "rgba(224,90,90,0.15)" : "linear-gradient(135deg, #4a8c4a, #2d6e2d)", color: timerAtivo ? "#e05a5a" : "#fff", border: timerAtivo ? "1px solid rgba(224,90,90,0.3)" : "none", borderRadius: 50, padding: "12px 28px", cursor: "pointer", fontSize: 14, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, boxShadow: timerAtivo ? "none" : "0 4px 16px rgba(74,140,74,0.35)" }}>
              {timerAtivo ? "⏸ Pausar" : "▶ Iniciar Pose"}
            </button>
            {poseIdx < poses.length - 1 && (
              <button onClick={avancar}
                style={{ background: "none", border: `1px solid rgba(74,140,74,0.25)`, color: "#4a8c4a", borderRadius: 50, padding: "12px 22px", cursor: "pointer", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>
                Próxima →
              </button>
            )}
          </div>
        </div>

        {/* Right */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: d ? "rgba(15,30,17,0.8)" : "rgba(255,255,255,0.8)", borderRadius: 20, padding: "22px", border: `1px solid rgba(74,140,74,0.1)` }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: postura.cor, fontWeight: 600, fontStyle: "italic", marginBottom: 16 }}>📋 Instruções</div>
            {postura.passos.map((p, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < postura.passos.length - 1 ? `1px solid rgba(74,140,74,0.08)` : "none" }}>
                <span style={{ color: postura.cor, fontWeight: 700, fontSize: 14, minWidth: 24 }}>{i + 1}.</span>
                <span style={{ fontSize: 13.5, lineHeight: 1.6, opacity: 0.85 }}>{p}</span>
              </div>
            ))}
          </div>

          <div style={{ background: `${postura.cor}10`, borderRadius: 16, padding: "16px 18px", border: `1px solid ${postura.cor}20` }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: postura.cor, marginBottom: 8 }}>🌬️ Respiração</div>
            <div style={{ fontSize: 13, lineHeight: 1.6, opacity: 0.85 }}>{postura.respiracao}</div>
          </div>

          <div style={{ background: d ? "rgba(15,30,17,0.8)" : "rgba(255,255,255,0.8)", borderRadius: 16, padding: "16px 18px", border: `1px solid rgba(74,140,74,0.1)` }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: "#4a8c4a", marginBottom: 10 }}>Sequência da Aula</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {poses.map((p, i) => (
                <div key={i} onClick={() => { setPoseIdx(i); setTimerAtivo(false); setTimerKey(k=>k+1); }}
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 12, background: i === poseIdx ? `${p.cor}18` : "transparent", border: i === poseIdx ? `1px solid ${p.cor}30` : "1px solid transparent", cursor: "pointer", transition: "all 0.2s" }}>
                  <span style={{ fontSize: 18 }}>{p.emoji}</span>
                  <span style={{ fontSize: 13, fontWeight: i === poseIdx ? 600 : 400, opacity: concluidas.includes(i) && i !== poseIdx ? 0.5 : 1 }}>{p.nome}</span>
                  {concluidas.includes(i) && <span style={{ marginLeft: "auto", color: "#22c55e", fontSize: 14 }}>✓</span>}
                  {i === poseIdx && !concluidas.includes(i) && <span style={{ marginLeft: "auto", color: p.cor, fontSize: 11, fontWeight: 600 }}>ATUAL</span>}
                </div>
              ))}
            </div>
          </div>

          {poseIdx === poses.length - 1 && concluidas.length >= poses.length - 1 && (
            <div style={{ background: "linear-gradient(135deg, rgba(74,140,74,0.15), rgba(45,110,45,0.08))", borderRadius: 16, padding: "20px", border: "1px solid rgba(74,140,74,0.25)", textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🎉</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: "#4a8c4a", fontStyle: "italic" }}>Parabéns! Sequência concluída!</div>
              <div style={{ fontSize: 13, opacity: 0.7, marginTop: 6 }}>Namastê 🙏 Sua prática de hoje foi incrível.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function YogaEmCasa() {
  const [dark, setDark] = useState(false);
  const [aba, setAba] = useState("inicio");
  const [posturaDetalhe, setPosturaDetalhe] = useState(null);
  const [sessaoAtiva, setSessaoAtiva] = useState(null);
  const [tarefas, setTarefas] = useState([
    { id: "t1", titulo: "Sessão matinal de yoga", responsavel: "Ana Clara", telefone: "5511999990000", prazo: "2026-02-25", status: "pendente", postura: "Saudação ao Sol", prioridade: "alta" },
    { id: "t2", titulo: "Meditação noturna", responsavel: "Carlos Souza", telefone: "5511988880000", prazo: "2026-02-22", status: "concluido", postura: "Meditação Mindfulness", prioridade: "média" }
  ]);
  const [modalTarefa, setModalTarefa] = useState(false);
  const [formTarefa, setFormTarefa] = useState({ titulo:"", responsavel:"", telefone:"", prazo:"", postura:"", prioridade:"média", status:"pendente" });
  const [notifs, setNotifs] = useState([]);
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("todos");
  const d = dark;

  const notif = (msg, tipo="ok") => {
    const id = Math.random().toString(36).substr(2,6);
    setNotifs(p => [...p, { id, msg, tipo }]);
    setTimeout(() => setNotifs(p => p.filter(n => n.id !== id)), 3500);
  };

  const enviarWpp = (t) => {
    const msg = encodeURIComponent(`🧘‍♀️ *Yoga em Casa* — Nova Tarefa!\n\nOlá, *${t.responsavel}*! 🌿\n\n📋 *Tarefa:* ${t.titulo}\n🌿 *Prática:* ${t.postura}\n📅 *Prazo:* ${t.prazo}\n⚡ *Prioridade:* ${t.prioridade}\n\nNamastê! 🙏`);
    window.open(`https://wa.me/${t.telefone.replace(/\D/g,"")}?text=${msg}`, "_blank");
  };

  const salvarTarefa = () => {
    if (!formTarefa.titulo || !formTarefa.responsavel) { notif("Preencha título e responsável!", "erro"); return; }
    const nova = { ...formTarefa, id: Math.random().toString(36).substr(2,8) };
    setTarefas(p => [...p, nova]);
    setModalTarefa(false);
    setFormTarefa({ titulo:"", responsavel:"", telefone:"", prazo:"", postura:"", prioridade:"média", status:"pendente" });
    notif("Tarefa criada! 🌿 Enviando WhatsApp...");
    if (nova.telefone) setTimeout(() => enviarWpp(nova), 800);
  };

  const tarefasFiltradas = tarefas.filter(t => {
    const mFiltro = filtro === "todos" || t.status === filtro;
    const mBusca = t.titulo.toLowerCase().includes(busca.toLowerCase()) || t.responsavel.toLowerCase().includes(busca.toLowerCase());
    return mFiltro && mBusca;
  });

  const pendentes = tarefas.filter(t => t.status === "pendente").length;
  const concluidas = tarefas.filter(t => t.status === "concluido").length;

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'DM Sans', sans-serif; }
    
    .app {
      min-height: 100vh;
      background: ${d ? "linear-gradient(140deg, #060e07 0%, #0c1a0e 60%, #060e07 100%)" : "linear-gradient(140deg, #eef7ee 0%, #e5f2e5 60%, #f2f9f2 100%)"};
      color: ${d ? "#ddeedd" : "#1a2e1a"};
      transition: background 0.4s, color 0.4s;
      position: relative;
    }
    
    .app::before {
      content:''; position:fixed; top:-40%; right:-25%; width:80vw; height:80vw;
      background: ${d ? "radial-gradient(circle, rgba(74,124,74,0.07) 0%, transparent 65%)" : "radial-gradient(circle, rgba(134,194,134,0.18) 0%, transparent 65%)"};
      border-radius:50%; pointer-events:none; z-index:0;
    }
    
    .header {
      background: ${d ? "rgba(6,14,7,0.88)" : "rgba(255,255,255,0.78)"};
      backdrop-filter: blur(24px);
      border-bottom: 1px solid ${d ? "rgba(100,160,100,0.12)" : "rgba(80,140,80,0.12)"};
      padding: 14px 0;
      position: sticky; top: 0; z-index: 100;
    }
    
    .container { max-width: 1100px; margin: 0 auto; padding: 0 22px; position: relative; z-index: 1; }
    
    .logo-h1 { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 600; font-style: italic; color: ${d ? "#80cc80" : "#2d6e2d"}; }
    .logo-sub { font-size: 10px; letter-spacing: 2.5px; text-transform: uppercase; opacity: 0.55; }
    
    .btn-prim { background: linear-gradient(135deg, #4a8c4a, #2d6e2d); color: #fff; border: none; border-radius: 50px; padding: 9px 22px; cursor: pointer; font-size: 13px; font-family: 'DM Sans', sans-serif; font-weight: 600; display: flex; align-items: center; gap: 6px; box-shadow: 0 4px 14px rgba(74,140,74,0.35); transition: all .3s; }
    .btn-prim:hover { transform: translateY(-2px); box-shadow: 0 7px 20px rgba(74,140,74,0.45); }
    
    .btn-ghost { background: none; border: 1px solid ${d ? "rgba(100,160,100,0.22)" : "rgba(74,140,74,0.22)"}; color: ${d ? "#80cc80" : "#2d6e2d"}; border-radius: 50px; padding: 8px 18px; cursor: pointer; font-size: 13px; font-family: 'DM Sans', sans-serif; font-weight: 500; transition: all .3s; }
    .btn-ghost:hover { background: rgba(74,140,74,0.1); }
    
    .nav { display: flex; gap: 2px; padding: 16px 0 0; overflow-x: auto; }
    .nav-btn { background: none; border: none; padding: 9px 18px; cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500; color: ${d ? "#5a8a5a" : "#6a9a6a"}; border-bottom: 2px solid transparent; transition: all .25s; white-space: nowrap; display: flex; align-items: center; gap: 6px; }
    .nav-btn.active { color: ${d ? "#80cc80" : "#2d6e2d"}; border-bottom-color: ${d ? "#80cc80" : "#2d6e2d"}; }
    .nav-btn:hover { color: ${d ? "#80cc80" : "#2d6e2d"}; }
    
    .section-h { font-family: 'Cormorant Garamond', serif; font-size: 28px; font-weight: 600; font-style: italic; color: ${d ? "#80cc80" : "#2d6e2d"}; margin-bottom: 22px; }
    
    .card { background: ${d ? "rgba(12,24,14,0.82)" : "rgba(255,255,255,0.82)"}; border: 1px solid ${d ? "rgba(100,160,100,0.1)" : "rgba(80,140,80,0.1)"}; border-radius: 20px; backdrop-filter: blur(10px); transition: all .3s; }
    .card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.1); }
    
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 18px; }
    
    .badge { font-size: 10px; font-weight: 700; padding: 3px 10px; border-radius: 50px; text-transform: uppercase; letter-spacing: 0.5px; }
    
    .field label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; color: ${d ? "#6aaa6a" : "#4a7a4a"}; }
    .field input, .field select { width: 100%; background: ${d ? "rgba(20,40,22,0.8)" : "rgba(255,255,255,0.95)"}; border: 1px solid ${d ? "rgba(100,160,100,0.2)" : "rgba(80,140,80,0.18)"}; color: ${d ? "#ddeedd" : "#1a2e1a"}; border-radius: 12px; padding: 10px 14px; font-size: 13px; font-family: 'DM Sans', sans-serif; outline: none; transition: all .3s; }
    .field input:focus, .field select:focus { border-color: #4a8c4a; box-shadow: 0 0 0 3px rgba(74,140,74,0.15); }
    .field select option { background: ${d ? "#0c1a0e" : "#fff"}; }
    
    .notif-wrap { position: fixed; top: 75px; right: 18px; z-index: 600; display: flex; flex-direction: column; gap: 10px; }
    .notif { background: ${d ? "rgba(8,18,10,0.96)" : "rgba(255,255,255,0.96)"}; border-left: 3px solid #4a8c4a; border-radius: 14px; padding: 12px 18px; font-size: 13px; box-shadow: 0 8px 28px rgba(0,0,0,0.2); backdrop-filter: blur(12px); animation: slideL .3s ease; max-width: 290px; }
    .notif.erro { border-left-color: #e05a5a; }
    
    @keyframes slideL { from { transform: translateX(110%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideUp { from { transform: translateY(24px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    @keyframes bounce { 0%,80%,100% { transform: scale(0); } 40% { transform: scale(1); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    
    .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.65); backdrop-filter: blur(8px); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; animation: fadeIn .2s ease; }
    .modal { background: ${d ? "rgba(8,18,10,0.98)" : "rgba(248,253,248,0.98)"}; border: 1px solid rgba(74,140,74,0.18); border-radius: 24px; padding: 32px; width: 100%; max-width: 520px; box-shadow: 0 30px 80px rgba(0,0,0,0.35); animation: slideUp .3s ease; }
    .modal-title { font-family: 'Cormorant Garamond', serif; font-size: 24px; font-weight: 600; font-style: italic; color: ${d ? "#80cc80" : "#2d6e2d"}; margin-bottom: 22px; }
    
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .full { grid-column: 1 / -1; }
    
    .stat-card { padding: 20px 22px; }
    .pose-card { padding: 24px 20px; text-align: center; cursor: pointer; }
    .seq-card { padding: 22px; cursor: pointer; display: flex; gap: 18px; align-items: flex-start; }
    
    .tarefa-card { padding: 16px 20px; display: flex; align-items: flex-start; gap: 14px; margin-bottom: 10px; }
    .filtro-btn { background: ${d ? "rgba(20,40,22,0.8)" : "rgba(255,255,255,0.8)"}; border: 1px solid ${d ? "rgba(100,160,100,0.15)" : "rgba(80,140,80,0.15)"}; color: ${d ? "#8ab88a" : "#4a7a4a"}; border-radius: 50px; padding: 6px 16px; cursor: pointer; font-size: 12px; font-family: 'DM Sans', sans-serif; font-weight: 500; transition: all .3s; }
    .filtro-btn.ativo { background: linear-gradient(135deg, #4a8c4a, #2d6e2d); color: white; border-color: transparent; box-shadow: 0 3px 10px rgba(74,140,74,0.28); }
    
    @media (max-width: 600px) {
      .form-grid { grid-template-columns: 1fr; }
      .full { grid-column: 1; }
      .grid-3 { grid-template-columns: 1fr 1fr; }
    }
  `;

  const getNivelColor = (n) => n === "Iniciante" ? "#4a8c4a" : n === "Intermediário" ? "#8c7a2d" : "#4a6a8c";

  return (
    <>
      <style>{css}</style>
      <div className="app">

        {/* NOTIFICAÇÕES */}
        <div className="notif-wrap">
          {notifs.map(n => <div key={n.id} className={`notif ${n.tipo}`}>{n.msg}</div>)}
        </div>

        {/* SESSION OVERLAY */}
        {sessaoAtiva && <SessaoGuiada sequencia={sessaoAtiva} dark={d} onFechar={() => setSessaoAtiva(null)}/>}

        {/* POSE DETAIL */}
        {posturaDetalhe && <PoseDetalhe postura={posturaDetalhe} dark={d} onFechar={() => setPosturaDetalhe(null)}/>}

        {/* HEADER */}
        <header className="header">
          <div className="container">
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:12, flexWrap:"wrap" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:44, height:44, background:"linear-gradient(135deg, #4a8c4a, #2d6e2d)", borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, boxShadow:"0 4px 16px rgba(74,140,74,0.4)" }}>🧘</div>
                <div>
                  <div className="logo-h1">Yoga em Casa</div>
                  <div className="logo-sub">Sua prática diária</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button className="btn-ghost" onClick={() => setDark(!d)}>{d ? "☀️ Claro" : "🌙 Escuro"}</button>
                <button className="btn-prim" onClick={() => setModalTarefa(true)}>＋ Nova Tarefa</button>
              </div>
            </div>
            <nav className="nav">
              {[
                {id:"inicio",icon:"🏠",label:"Início"},
                {id:"aulas",icon:"📚",label:"Biblioteca"},
                {id:"praticar",icon:"🎯",label:"Praticar"},
                {id:"instrutora",icon:"🤖",label:"IA Instrutora"},
                {id:"tarefas",icon:"📋",label:"Tarefas"},
              ].map(a => (
                <button key={a.id} className={`nav-btn ${aba===a.id?"active":""}`} onClick={() => setAba(a.id)}>
                  {a.icon} {a.label}
                </button>
              ))}
            </nav>
          </div>
        </header>

        {/* MAIN */}
        <main style={{ padding:"30px 0 60px" }}>
          <div className="container">

            {/* ============ INICIO ============ */}
            {aba === "inicio" && (
              <>
                {/* Stats */}
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(170px, 1fr))", gap:14, marginBottom:30 }}>
                  {[
                    {icon:"📚", num:POSTURAS.length, label:"Posturas", c:"#4a8c4a"},
                    {icon:"🎯", num:SEQUENCIAS.length, label:"Sequências", c:"#3d7a5e"},
                    {icon:"📋", num:tarefas.length, label:"Tarefas", c:"#5a7a3a"},
                    {icon:"⏳", num:pendentes, label:"Pendentes", c:"#f59e0b"},
                    {icon:"✅", num:concluidas, label:"Concluídas", c:"#22c55e"},
                  ].map((s,i) => (
                    <div key={i} className="card stat-card">
                      <div style={{fontSize:26, marginBottom:6}}>{s.icon}</div>
                      <div style={{fontSize:30, fontWeight:700, color:s.c, fontFamily:"'Cormorant Garamond', serif"}}>{s.num}</div>
                      <div style={{fontSize:11, textTransform:"uppercase", letterSpacing:1, opacity:0.6, marginTop:3}}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Destaque: Posturas */}
                <h2 className="section-h">Posturas em Destaque</h2>
                <div className="grid-3" style={{marginBottom:32}}>
                  {POSTURAS.slice(0,6).map(p => (
                    <div key={p.id} className="card pose-card" onClick={() => setPosturaDetalhe(p)}>
                      <PoseSVG id={p.id} color={p.cor} size={100}/>
                      <div style={{fontFamily:"'Cormorant Garamond', serif", fontSize:16, fontWeight:600, color:p.cor, marginTop:10, fontStyle:"italic"}}>{p.nome}</div>
                      <div style={{fontSize:11, opacity:0.6, marginTop:3}}>{p.sanscrito}</div>
                      <span className="badge" style={{color:getNivelColor(p.nivel), background:`${getNivelColor(p.nivel)}18`, marginTop:8, display:"inline-block"}}>{p.nivel}</span>
                    </div>
                  ))}
                </div>

                {/* Sequências */}
                <h2 className="section-h">Aulas Rápidas</h2>
                <div className="grid-2">
                  {SEQUENCIAS.map(s => (
                    <div key={s.id} className="card seq-card" onClick={() => setSessaoAtiva(s)}>
                      <div style={{fontSize:40}}>{s.emoji}</div>
                      <div style={{flex:1}}>
                        <div style={{fontFamily:"'Cormorant Garamond', serif", fontSize:19, fontWeight:600, color:d?"#80cc80":"#2d6e2d", fontStyle:"italic"}}>{s.nome}</div>
                        <div style={{fontSize:12, opacity:0.65, margin:"4px 0 10px"}}>{s.descricao}</div>
                        <div style={{display:"flex", gap:10, flexWrap:"wrap"}}>
                          <span className="badge" style={{background:"rgba(74,140,74,0.12)", color:"#4a8c4a"}}>⏱ {s.duracao}</span>
                          <span className="badge" style={{background:"rgba(74,140,74,0.12)", color:"#4a8c4a"}}>{s.nivel}</span>
                          <span className="badge" style={{background:"rgba(74,140,74,0.12)", color:"#4a8c4a"}}>{s.poses.length} posturas</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* ============ AULAS / BIBLIOTECA ============ */}
            {aba === "aulas" && (
              <>
                <h2 className="section-h">📚 Biblioteca de Posturas</h2>
                <p style={{fontSize:14, opacity:0.65, marginBottom:28, lineHeight:1.7}}>
                  Explore nossa coleção completa de posturas. Clique em qualquer uma para ver instruções detalhadas passo a passo, temporizador e guia de respiração.
                </p>
                <div className="grid-3">
                  {POSTURAS.map(p => (
                    <div key={p.id} className="card" style={{cursor:"pointer", overflow:"hidden", padding:0}} onClick={() => setPosturaDetalhe(p)}>
                      <div style={{background:`linear-gradient(135deg, ${p.cor}18, ${p.cor}06)`, padding:"24px 20px 16px", display:"flex", flexDirection:"column", alignItems:"center", borderBottom:`1px solid ${p.cor}12`}}>
                        <PoseSVG id={p.id} color={p.cor} size={120}/>
                      </div>
                      <div style={{padding:"16px 18px 20px"}}>
                        <div style={{fontFamily:"'Cormorant Garamond', serif", fontSize:18, fontWeight:600, color:p.cor, fontStyle:"italic"}}>{p.nome}</div>
                        <div style={{fontSize:11, opacity:0.55, marginTop:2, letterSpacing:0.5}}>{p.sanscrito}</div>
                        <div style={{fontSize:12.5, lineHeight:1.55, opacity:0.75, margin:"10px 0 12px"}}>{p.descricao.substring(0,80)}...</div>
                        <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
                          <span className="badge" style={{color:getNivelColor(p.nivel), background:`${getNivelColor(p.nivel)}15`}}>{p.nivel}</span>
                          <span className="badge" style={{color:"#4a8c4a", background:"rgba(74,140,74,0.1)"}}>⏱ {Math.floor(p.duracaoSeg/60)}min</span>
                        </div>
                        <button style={{marginTop:14, width:"100%", background:`linear-gradient(135deg, ${p.cor}, #2d6e2d)`, color:"#fff", border:"none", borderRadius:10, padding:"9px", cursor:"pointer", fontSize:12.5, fontFamily:"'DM Sans',sans-serif", fontWeight:600}}>
                          📖 Ver Aula Completa
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* ============ PRATICAR ============ */}
            {aba === "praticar" && (
              <>
                <h2 className="section-h">🎯 Escolha sua Prática</h2>
                <p style={{fontSize:14, opacity:0.65, marginBottom:28, lineHeight:1.7}}>
                  Selecione uma sequência guiada e siga as instruções passo a passo com timer integrado e guia de respiração.
                </p>
                <div style={{display:"flex", flexDirection:"column", gap:18}}>
                  {SEQUENCIAS.map(s => {
                    const poses = s.poses.map(id => POSTURAS.find(p => p.id === id)).filter(Boolean);
                    return (
                      <div key={s.id} className="card" style={{padding:"26px 28px", display:"grid", gridTemplateColumns:"auto 1fr auto", gap:24, alignItems:"center"}}>
                        <div style={{fontSize:52}}>{s.emoji}</div>
                        <div>
                          <div style={{fontFamily:"'Cormorant Garamond', serif", fontSize:24, fontWeight:600, color:d?"#80cc80":"#2d6e2d", fontStyle:"italic"}}>{s.nome}</div>
                          <div style={{fontSize:13.5, opacity:0.7, margin:"6px 0 14px", lineHeight:1.6}}>{s.descricao}</div>
                          <div style={{display:"flex", gap:8, flexWrap:"wrap", marginBottom:14}}>
                            <span className="badge" style={{background:"rgba(74,140,74,0.12)", color:"#4a8c4a"}}>⏱ {s.duracao}</span>
                            <span className="badge" style={{background:"rgba(74,140,74,0.12)", color:"#4a8c4a"}}>{s.nivel}</span>
                          </div>
                          <div style={{display:"flex", gap:10, flexWrap:"wrap"}}>
                            {poses.map(p => (
                              <div key={p.id} style={{display:"flex", alignItems:"center", gap:5, background:`${p.cor}12`, borderRadius:50, padding:"4px 12px"}}>
                                <span style={{fontSize:14}}>{p.emoji}</span>
                                <span style={{fontSize:12, color:p.cor, fontWeight:500}}>{p.nome}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <button onClick={() => setSessaoAtiva(s)} className="btn-prim" style={{fontSize:14, padding:"12px 28px", whiteSpace:"nowrap"}}>
                          ▶ Iniciar Aula
                        </button>
                      </div>
                    );
                  })}
                </div>

                <h2 className="section-h" style={{marginTop:40}}>🌿 Praticar Postura Única</h2>
                <div className="grid-3">
                  {POSTURAS.map(p => (
                    <div key={p.id} className="card" style={{padding:"18px 16px", cursor:"pointer", display:"flex", alignItems:"center", gap:14}} onClick={() => setPosturaDetalhe(p)}>
                      <PoseSVG id={p.id} color={p.cor} size={60}/>
                      <div>
                        <div style={{fontFamily:"'Cormorant Garamond', serif", fontSize:15, fontWeight:600, color:p.cor, fontStyle:"italic"}}>{p.nome}</div>
                        <div style={{fontSize:11, opacity:0.55}}>{p.sanscrito}</div>
                        <div style={{fontSize:11, color:"#4a8c4a", marginTop:4}}>⏱ {Math.floor(p.duracaoSeg/60)} min · {p.nivel}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* ============ IA INSTRUTORA ============ */}
            {aba === "instrutora" && (
              <>
                <div style={{marginBottom:24}}>
                  <h2 className="section-h">🤖 Devi — IA Instrutora de Yoga</h2>
                  <p style={{fontSize:14, opacity:0.65, lineHeight:1.7}}>
                    Converse com Devi, sua instrutora de yoga com inteligência artificial. Tire dúvidas sobre posturas, respiração, meditação, benefícios e muito mais.
                  </p>
                </div>
                <AIInstrutora dark={d}/>
                <div style={{marginTop:24, display:"flex", gap:12, flexWrap:"wrap"}}>
                  {["Como fazer o Cachorro para Baixo corretamente?", "Qual postura ajuda com dor nas costas?", "Como meditar para iniciantes?", "Quais benefícios do Guerreiro I?"].map(q => (
                    <div key={q} onClick={() => { setAba("instrutora"); }} style={{background:d?"rgba(20,40,22,0.6)":"rgba(255,255,255,0.7)", border:"1px solid rgba(74,140,74,0.15)", borderRadius:50, padding:"8px 16px", fontSize:12.5, cursor:"pointer", color:d?"#80cc80":"#2d6e2d", transition:"all .2s"}}
                      onMouseEnter={e => e.target.style.background=`rgba(74,140,74,0.15)`}
                      onMouseLeave={e => e.target.style.background=d?"rgba(20,40,22,0.6)":"rgba(255,255,255,0.7)"}>
                      💬 {q}
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* ============ TAREFAS ============ */}
            {aba === "tarefas" && (
              <>
                <h2 className="section-h">📋 Gerenciar Tarefas</h2>
                <div style={{display:"flex", gap:10, marginBottom:20, flexWrap:"wrap"}}>
                  {[{k:"todos",l:"Todas"},{k:"pendente",l:"⏳ Pendentes"},{k:"andamento",l:"🔄 Andamento"},{k:"concluido",l:"✅ Concluídas"}].map(f => (
                    <button key={f.k} className={`filtro-btn ${filtro===f.k?"ativo":""}`} onClick={() => setFiltro(f.k)}>{f.l}</button>
                  ))}
                  <input value={busca} onChange={e => setBusca(e.target.value)} placeholder="🔍 Buscar..."
                    style={{flex:1, maxWidth:250, background:d?"rgba(20,40,22,0.8)":"rgba(255,255,255,0.9)", border:"1px solid rgba(74,140,74,0.2)", color:d?"#ddeedd":"#1a2e1a", borderRadius:50, padding:"7px 16px", fontSize:13, fontFamily:"'DM Sans',sans-serif", outline:"none"}}/>
                </div>
                {tarefasFiltradas.length === 0 ? (
                  <div style={{textAlign:"center", padding:"60px 20px", opacity:0.5}}>
                    <div style={{fontSize:40, marginBottom:10}}>🌸</div>
                    <div style={{fontFamily:"'Cormorant Garamond', serif", fontSize:20, fontStyle:"italic"}}>Nenhuma tarefa encontrada</div>
                  </div>
                ) : tarefasFiltradas.map(t => {
                  const stMap = {pendente:{c:"#f59e0b",l:"Pendente"}, andamento:{c:"#3b82f6",l:"Andamento"}, concluido:{c:"#22c55e",l:"Concluído"}};
                  const st = stMap[t.status] || stMap.pendente;
                  return (
                    <div key={t.id} className="card tarefa-card">
                      <div style={{width:10, height:10, borderRadius:"50%", background:st.c, marginTop:5, flexShrink:0}}/>
                      <div style={{flex:1}}>
                        <div style={{fontSize:15, fontWeight:600, marginBottom:5, display:"flex", gap:8, flexWrap:"wrap", alignItems:"center"}}>
                          {t.titulo}
                          <span className="badge" style={{color:st.c, background:`${st.c}18`}}>{st.l}</span>
                        </div>
                        <div style={{display:"flex", gap:14, fontSize:12, opacity:0.65, flexWrap:"wrap"}}>
                          <span>👤 {t.responsavel}</span>
                          {t.postura && <span>🌿 {t.postura}</span>}
                          {t.prazo && <span>📅 {t.prazo}</span>}
                        </div>
                      </div>
                      <div style={{display:"flex", gap:6}}>
                        {t.telefone && (
                          <button onClick={() => enviarWpp(t)} style={{background:"linear-gradient(135deg,#25D366,#128C7E)", color:"#fff", border:"none", borderRadius:10, padding:"6px 10px", cursor:"pointer", fontSize:13}}>💬</button>
                        )}
                        <select value={t.status} onChange={e => setTarefas(p => p.map(x => x.id===t.id ? {...x,status:e.target.value} : x))}
                          style={{background:d?"rgba(20,40,22,0.9)":"#fff", border:"1px solid rgba(74,140,74,0.2)", color:d?"#ddeedd":"#1a2e1a", borderRadius:10, padding:"6px 10px", cursor:"pointer", fontSize:12, fontFamily:"'DM Sans',sans-serif"}}>
                          <option value="pendente">⏳</option>
                          <option value="andamento">🔄</option>
                          <option value="concluido">✅</option>
                        </select>
                        <button onClick={() => setTarefas(p => p.filter(x => x.id !== t.id))}
                          style={{background:"none", border:"1px solid rgba(224,90,90,0.2)", color:"#e05a5a", borderRadius:10, padding:"6px 10px", cursor:"pointer", fontSize:13}}>🗑️</button>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </main>

        {/* MODAL TAREFA */}
        {modalTarefa && (
          <div className="overlay" onClick={e => e.target===e.currentTarget && setModalTarefa(false)}>
            <div className="modal">
              <div className="modal-title">🌿 Nova Tarefa de Yoga</div>
              <div className="form-grid">
                <div className="field full"><label>Título *</label><input placeholder="Ex: Sessão matinal de yoga..." value={formTarefa.titulo} onChange={e => setFormTarefa({...formTarefa,titulo:e.target.value})}/></div>
                <div className="field"><label>Responsável *</label><input placeholder="Nome completo" value={formTarefa.responsavel} onChange={e => setFormTarefa({...formTarefa,responsavel:e.target.value})}/></div>
                <div className="field"><label>WhatsApp</label><input placeholder="5511999999999" value={formTarefa.telefone} onChange={e => setFormTarefa({...formTarefa,telefone:e.target.value})}/></div>
                <div className="field"><label>Postura</label>
                  <select value={formTarefa.postura} onChange={e => setFormTarefa({...formTarefa,postura:e.target.value})}>
                    <option value="">Selecionar...</option>
                    {POSTURAS.map(p => <option key={p.id} value={p.nome}>{p.emoji} {p.nome}</option>)}
                  </select>
                </div>
                <div className="field"><label>Prazo</label><input type="date" value={formTarefa.prazo} onChange={e => setFormTarefa({...formTarefa,prazo:e.target.value})}/></div>
                <div className="field"><label>Prioridade</label>
                  <select value={formTarefa.prioridade} onChange={e => setFormTarefa({...formTarefa,prioridade:e.target.value})}>
                    <option value="alta">🔴 Alta</option>
                    <option value="média">🟡 Média</option>
                    <option value="baixa">🟢 Baixa</option>
                  </select>
                </div>
              </div>
              {formTarefa.telefone && <div style={{marginTop:14, padding:"10px 14px", background:"rgba(37,211,102,0.1)", borderRadius:10, fontSize:12, color:"#25D366"}}>📱 WhatsApp será enviado automaticamente ao salvar!</div>}
              <div style={{display:"flex", gap:10, justifyContent:"flex-end", marginTop:22}}>
                <button className="btn-ghost" onClick={() => setModalTarefa(false)}>Cancelar</button>
                <button className="btn-prim" onClick={salvarTarefa}>✨ Criar Tarefa</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
