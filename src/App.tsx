import {
  Check,
  CheckCircle2,
  Gift,
  Info,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const CHECKOUT_URL = "https://pay.cakto.com.br/hjrbhq5_1491916";
const DECLINE_URL = "https://templatedb.github.io/kit-cha-venas-natal/";

interface BonusItem {
  number: string;
  title: string;
  description: string;
}

const INCLUDED_IN_BASIC: string[] = [
  "+400 artes para chávenas",
  "50 frases prontas",
  "Acesso vitalício",
  "Apoio 24 horas",
];

const COMPLETE_PLAN_BONUSES: BonusItem[] = [
  {
    number: "01",
    title: "+200 Moldes Variados de Enfeites para o Natal",
    description:
      "Moldes prontos a imprimir para decorares a árvore, a mesa e cada canto da casa.",
  },
  {
    number: "02",
    title: "Jogo de Desafios e Punições",
    description:
      "Dinâmica animada em grupo para tornar o serão de Natal mais divertido em família ou com amigos.",
  },
  {
    number: "03",
    title: "Jogo Missão Secreta",
    description:
      "Cartas com missões discretas para envolver todos os convidados durante a noite.",
  },
  {
    number: "04",
    title: "+85 Artes de Plaquinhas para Decoração de Natal",
    description:
      "Frases festivas prontas a emoldurar ou colocar junto às prendas e à mesa.",
  },
  {
    number: "05",
    title: "+80 Artes para Papéis de Embrulho",
    description:
      "Padrões natalícios exclusivos para imprimires e embrulhares as tuas prendas.",
  },
  {
    number: "06",
    title: "50 Cartões de Natal",
    description:
      "Cartões prontos a descarregar e personalizar com uma mensagem especial.",
  },
  {
    number: "07",
    title: "Etiquetas Personalizadas para Prendas",
    description:
      "Etiquetas prontas a recortar para identificar cada embrulho com um toque cuidado.",
  },
  {
    number: "08",
    title: "40 Perguntas Engraçadas para a Consoada",
    description:
      "Tópicos leves e bem-dispostos para animar a conversa à mesa da consoada.",
  },
  {
    number: "09",
    title: "100 Ideias de Prendas para Amigo Secreto",
    description:
      "Lista prática de sugestões para escolheres a prenda certa sem complicações.",
  },
  {
    number: "10",
    title: "Mensagens para Relacionamento",
    description:
      "Textos prontos a adaptar e enviar ao teu par nesta época natalícia.",
  },
  {
    number: "11",
    title: "Acesso Vitalício",
    description:
      "Ficas com todos os ficheiros disponíveis para sempre, para descarregar quando quiseres.",
  },
  {
    number: "12",
    title: "Atualizações Semanais nas Artes e Moldes",
    description:
      "Novos ficheiros adicionados regularmente para renovares as tuas criações festivas.",
  },
  {
    number: "13",
    title: "Novos Bónus e Melhorias Futuras sem Custo Adicional",
    description:
      "Todas as novidades e melhorias futuras do Plano Completo ficam logo disponíveis na tua conta.",
  },
];

const SNOWFLAKES = [
  { left: "6%", size: 4, duration: "9s", delay: "0s" },
  { left: "16%", size: 3, duration: "11s", delay: "1.5s" },
  { left: "27%", size: 5, duration: "8.5s", delay: "0.7s" },
  { left: "39%", size: 3, duration: "12s", delay: "2.4s" },
  { left: "52%", size: 4, duration: "10s", delay: "0.4s" },
  { left: "64%", size: 3, duration: "11.5s", delay: "3.1s" },
  { left: "76%", size: 5, duration: "9.5s", delay: "1.2s" },
  { left: "88%", size: 4, duration: "10.5s", delay: "2.1s" },
  { left: "94%", size: 3, duration: "12.5s", delay: "0.9s" },
];

function FestiveLightsGarland() {
  const bulbs = [
    { cx: 40, cy: 18, color: "#F4C857", delay: "0s" },
    { cx: 120, cy: 26, color: "#E04F44", delay: "0.6s" },
    { cx: 200, cy: 20, color: "#F4C857", delay: "1.2s" },
    { cx: 280, cy: 27, color: "#52B788", delay: "0.3s" },
    { cx: 360, cy: 19, color: "#F4C857", delay: "1.6s" },
    { cx: 440, cy: 26, color: "#E04F44", delay: "0.9s" },
    { cx: 520, cy: 18, color: "#F4C857", delay: "1.4s" },
    { cx: 600, cy: 27, color: "#52B788", delay: "0.5s" },
    { cx: 680, cy: 19, color: "#F4C857", delay: "1.1s" },
    { cx: 760, cy: 26, color: "#E04F44", delay: "0.2s" },
    { cx: 840, cy: 18, color: "#F4C857", delay: "1.7s" },
    { cx: 920, cy: 26, color: "#52B788", delay: "0.8s" },
    { cx: 1000, cy: 19, color: "#F4C857", delay: "1.3s" },
    { cx: 1080, cy: 27, color: "#E04F44", delay: "0.4s" },
    { cx: 1160, cy: 18, color: "#F4C857", delay: "1.0s" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="h-9 w-full opacity-85"
      >
        <path
          d="M0,10 Q80,30 160,14 T320,16 T480,15 T640,16 T800,15 T960,16 T1120,14 L1200,10"
          fill="none"
          stroke="#1E4D38"
          strokeWidth="1.5"
        />
        {bulbs.map((bulb, index) => (
          <g
            key={index}
            className="animate-twinkle"
            style={{
              animationDelay: bulb.delay,
              transformOrigin: `${bulb.cx}px ${bulb.cy}px`,
            }}
          >
            <circle cx={bulb.cx} cy={bulb.cy} r="7" fill={bulb.color} opacity="0.18" />
            <circle cx={bulb.cx} cy={bulb.cy} r="3.2" fill={bulb.color} />
          </g>
        ))}
      </svg>
    </div>
  );
}

function FestiveMugArt() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-32 w-32 items-center justify-center rounded-2xl border border-[#22513C] bg-[#0F3525] p-4 shadow-inner"
    >
      <svg viewBox="0 0 120 120" className="h-full w-full">
        {/* Subtle golden halo */}
        <circle cx="56" cy="64" r="42" fill="#F4C857" opacity="0.09" />
        {/* Steam */}
        <path
          d="M44,31 C41,25 47,21 44,15"
          fill="none"
          stroke="#F4C857"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M58,28 C55,22 61,18 58,12"
          fill="none"
          stroke="#FAF6EE"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Mug handle */}
        <path
          d="M82,50 C96,50 98,74 82,76"
          fill="none"
          stroke="#FAF6EE"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Mug body */}
        <rect
          x="28"
          y="40"
          width="56"
          height="50"
          rx="10"
          fill="#FAF6EE"
        />
        {/* Red festive band */}
        <rect x="28" y="54" width="56" height="16" fill="#C41E1E" />
        {/* Golden Christmas tree emblem */}
        <polygon points="56,57 50,67 62,67" fill="#F4C857" />
        <rect x="54.5" y="67" width="3" height="2.5" fill="#F4C857" />
        {/* Top rim */}
        <ellipse cx="56" cy="40" rx="28" ry="5" fill="#EDE4D2" />
        {/* Small gift box beside mug */}
        <rect x="74" y="74" width="24" height="20" rx="3" fill="#F4C857" />
        <rect x="84" y="74" width="4" height="20" fill="#C41E1E" />
        <rect x="74" y="82" width="24" height="4" fill="#C41E1E" />
      </svg>
    </div>
  );
}

function PrimaryCheckoutButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={CHECKOUT_URL}
      className={`inline-flex min-h-[54px] w-full items-center justify-center rounded-xl bg-[#F0B92D] px-6 py-4 text-center text-base font-bold leading-snug text-[#0B2A1D] shadow-md shadow-[#0B2A1D]/15 transition-all duration-150 hover:bg-[#F5C74B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2A1D] sm:text-lg ${className}`}
    >
      Sim, quero o Plano Completo por 9,00 €
    </a>
  );
}

function DeclineLink({ darkSurface = false }: { darkSurface?: boolean }) {
  return (
    <a
      href={DECLINE_URL}
      className={`inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-center text-sm underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        darkSurface
          ? "text-[#D7E3DC] hover:text-white focus-visible:outline-[#F4C857]"
          : "text-[#4D5E54] hover:text-[#17261D] focus-visible:outline-[#0B2A1D]"
      }`}
    >
      Não, obrigado. Quero ficar só com o Plano Básico.
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#17261D] pb-24 md:pb-0">
      {/* 1. Topo de Confirmação & Enquadramento Natalício */}
      <header className="relative overflow-hidden bg-[#0B2A1D] text-[#FAF6EE] border-b border-[#1E4D38]">
        <FestiveLightsGarland />

        {/* Neve discreta CSS */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {SNOWFLAKES.map((flake, idx) => (
            <span
              key={idx}
              className="animate-snow absolute -top-3 rounded-full bg-white/60"
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-5xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-14 lg:pb-12">
          {/* Selo / Faixa "Compra confirmada" */}
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2.5 rounded-md border border-[#F4C857]/55 bg-[#B91C1C] px-4 py-1.5 text-sm font-semibold tracking-wide text-white shadow-sm">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4C857]" />
              <span>Compra confirmada</span>
            </div>
          </div>

          {/* Título Principal + Subtítulo */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="rounded-2xl border border-[#E6DEC9] bg-[#FFFDF8] px-5 py-6 text-[#13291E] shadow-lg sm:px-8 sm:py-8">
              <h1 className="font-display text-balance text-2xl font-bold leading-tight tracking-tight text-[#0B2A1D] sm:text-4xl">
                A tua compra do Plano Básico está confirmada.{" "}
                <span className="text-[#C41E1E]">Antes de entrares, vê isto.</span>
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#364B3E] sm:text-lg">
                Já tens garantidas as +400 artes para chávenas, 50 frases
                prontas, acesso vitalício e apoio 24 horas. Falta só desbloquear
                os 13 bónus do Plano Completo.
              </p>

              {/* Resumo limpo do que já está confirmado no Plano Básico */}
              <div className="mt-5 border-t border-[#EAE2D0] pt-4">
                <p className="text-xs font-semibold tracking-wide text-[#586A5F]">
                  Incluído na tua compra atual (Plano Básico)
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-sm font-medium text-[#1F3A2C]">
                  {INCLUDED_IN_BASIC.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#196B44]" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* 2. Oferta Central + Avisos Obrigatórios */}
        <section
          aria-labelledby="oferta-central-titulo"
          className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Cartão Principal da Oferta */}
          <div className="rounded-2xl border border-[#DFD5BE] bg-[#FFFDF8] p-6 shadow-sm sm:p-8 lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8A6208]">
                <Sparkles className="h-4 w-4 shrink-0 text-[#C89413]" />
                <span>Oportunidade exclusiva pós-compra</span>
              </div>

              <h2
                id="oferta-central-titulo"
                className="font-display mt-2 text-balance text-2xl font-bold text-[#0B2A1D] sm:text-3xl"
              >
                Upgrade para o Plano Completo
              </h2>

              {/* Bloco de Preço e Comparação Honesta */}
              <div className="mt-5 rounded-xl border border-[#E7DEC8] bg-[#FAF6EE] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-[#46594E]">
                      Valor do upgrade agora
                    </p>
                    <p className="mt-0.5 text-4xl font-bold tabular-nums tracking-tight text-[#0B2A1D] sm:text-5xl">
                      9,00 €
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm text-[#586A5F]">
                      Plano Completo à parte:{" "}
                      <span className="font-semibold tabular-nums line-through text-[#7B5A5A]">
                        17,99 €
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#18603E]">
                      Básico + upgrade: 16,99 € no total
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm font-semibold text-[#0B2A1D]">
                  taxa de serviço e IVA já incluídos no total
                </p>

                <p className="mt-3 border-t border-[#E3DAC5] pt-3 text-sm leading-relaxed text-[#384C40]">
                  Comprar o Plano Completo à parte custaria 17,99 €. Aqui, por
                  já teres pago 7,99 € pelo Plano Básico, fazes o upgrade por{" "}
                  <strong className="tabular-nums text-[#0B2A1D]">9,00 €</strong>. No total, são 16,99 € — 1,00 € abaixo dos 17,99 € do Plano Completo.
                </p>
              </div>
            </div>

            {/* CTA Principal + Link de Recusa Discreto */}
            <div className="mt-6 flex flex-col items-center">
              <PrimaryCheckoutButton />
              <div className="mt-2.5">
                <DeclineLink />
              </div>
            </div>
          </div>

          {/* Coluna Direita: Ilustração Festiva + Avisos Obrigatórios Bem Visíveis */}
          <aside className="rounded-2xl border border-[#1E4D38] bg-[#0B2A1D] p-6 text-[#FAF6EE] sm:p-8 lg:col-span-5 flex flex-col justify-between">
            <div>
              <FestiveMugArt />

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#F4C857]">
                <Info className="h-4 w-4 shrink-0" />
                <span>Avisos importantes antes de confirmar</span>
              </div>

              <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#EBF2EE]">
                <li className="flex items-start gap-3">
                  <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#F4C857]" />
                  <span>
                    <strong className="text-white">Produto 100% digital</strong>
                    , chávena física não incluída.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F4C857]" />
                  <span>
                    <strong className="text-white">
                      Utiliza o mesmo e-mail da compra
                    </strong>{" "}
                    do Plano Básico para desbloquear os 13 bónus.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F4C857]" />
                  <span>
                    <strong className="text-white">
                      Entrega imediata por e-mail
                    </strong>{" "}
                    logo após a confirmação do pagamento.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-[#1E4D38] pt-4 text-xs leading-relaxed text-[#B9CCC1]">
              Acesso organizado para descarregar no teu telemóvel ou computador
              assim que o pagamento ficar confirmado.
            </div>
          </aside>
        </section>

        {/* 3. Lista Completa dos 13 Bónus do Plano Completo */}
        <section
          aria-labelledby="lista-bonus-titulo"
          className="mt-10 sm:mt-14"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wide text-[#8A6208]">
              Tudo o que desbloqueias com este upgrade
            </p>
            <h2
              id="lista-bonus-titulo"
              className="font-display mt-1.5 text-balance text-2xl font-bold text-[#0B2A1D] sm:text-3xl"
            >
              Os 13 bónus incluídos no Plano Completo
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#42554A] sm:text-base">
              Completa o teu kit natalício com moldes, jogos para a consoada,
              etiquetas, cartões e atualizações futuras.
            </p>
          </div>

          <ol className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {COMPLETE_PLAN_BONUSES.map((bonus) => (
              <li
                key={bonus.number}
                className="flex flex-col justify-between rounded-xl border border-[#E4DBC6] bg-[#FFFDF8] p-5 transition-colors duration-150 hover:border-[#C8B894]"
              >
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs font-bold tabular-nums text-[#9A6E0B]">
                      {bonus.number}.
                    </span>
                    <h3 className="text-base font-bold leading-snug text-[#0B2A1D]">
                      {bonus.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#46594E]">
                    {bonus.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 4. Secção Final de Confirmação + Avisos + Segundo Botão Principal */}
        <section
          aria-labelledby="decisao-final-titulo"
          className="mt-10 rounded-2xl border border-[#1E4D38] bg-[#0B2A1D] px-5 py-8 text-[#FAF6EE] sm:mt-14 sm:px-8 sm:py-10"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="decisao-final-titulo"
              className="font-display text-balance text-2xl font-bold text-white sm:text-3xl"
            >
              Garante os 13 bónus do Plano Completo agora
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#D7E4DD]">
              Em vez de pagares 17,99 € numa nova compra, desbloqueias todo o
              Plano Completo por apenas{" "}
              <strong className="tabular-nums text-[#F4C857]">9,00 €</strong>{" "}
              (Básico 7,99 € + upgrade 9,00 € = 16,99 € no total, 1,00 € abaixo dos 17,99 €; taxa de serviço e IVA já incluídos no total).
            </p>

            {/* Repetição clara dos avisos obrigatórios junto à decisão final */}
            <div className="mt-6 grid gap-3 rounded-xl border border-[#22523D] bg-[#0F3525] p-4 text-left text-xs leading-relaxed text-[#E3ECE7] sm:grid-cols-3 sm:text-sm">
              <div>
                <p className="font-semibold text-[#F4C857]">100% digital</p>
                <p className="mt-0.5">Chávena física não incluída.</p>
              </div>
              <div>
                <p className="font-semibold text-[#F4C857]">Mesmo e-mail</p>
                <p className="mt-0.5">
                  Usa o mesmo e-mail da compra para desbloquear.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#F4C857]">Entrega imediata</p>
                <p className="mt-0.5">
                  Recebes acesso por e-mail após o pagamento.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center">
              <PrimaryCheckoutButton />
              <div className="mt-3">
                <DeclineLink darkSurface />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4DBC6] bg-[#FAF6EE] py-6 text-center text-xs text-[#5A6B60]">
        <div className="mx-auto max-w-5xl px-4">
          Kit Chávenas de Natal · Acesso digital enviado por e-mail após
          confirmação
        </div>
      </footer>

      {/* Barra fixa inferior discreta apenas no telemóvel (<768px), sem tapar conteúdo */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DFD5BE] bg-[#FFFDF8]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <a
          href={CHECKOUT_URL}
          className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#F0B92D] px-4 py-2.5 text-center text-sm font-bold leading-tight text-[#0B2A1D] shadow-sm active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2A1D]"
        >
          Sim, quero o Plano Completo por 9,00 €
        </a>
      </div>
    </div>
  );
}
