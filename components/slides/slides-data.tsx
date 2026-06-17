import { Target, Microscope } from "lucide-react";
import type { ReactNode } from "react";
import { SlideFrame, SectionLabel } from "./slide-frame";

const TOTAL = 14;

function BulletList({
  items,
  dark,
  size = "base",
}: {
  items: readonly ReactNode[];
  dark?: boolean;
  size?: "sm" | "base" | "lg";
}) {
  const textSize =
    size === "lg" ? "text-xl" : size === "sm" ? "text-sm" : "text-base";
  return (
    <ul className={`space-y-3 ${textSize}`}>
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3 leading-snug">
          <span
            className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
              dark ? "bg-accent" : "bg-accent-foreground"
            }`}
          />
          <span
            className={dark ? "text-primary-foreground/80" : "text-foreground"}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function CitedBulletList({
  items,
  columns = 1,
  compact = false,
}: {
  items: readonly { text: ReactNode; citation: string }[];
  columns?: 1 | 2;
  compact?: boolean;
}) {
  return (
    <div
      className={
        columns === 2
          ? `grid grid-cols-2 gap-x-10 ${compact ? "gap-y-3" : "gap-y-4"}`
          : compact
            ? "space-y-3"
            : "space-y-4"
      }
    >
      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-3">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent-foreground" />
          <div>
            <p
              className={`font-medium leading-snug text-foreground ${
                compact ? "text-[15px]" : "text-[18px]"
              }`}
            >
              {item.text}
            </p>
            <p
              className={`mt-1 leading-snug text-muted-foreground ${
                compact ? "text-[12px] italic" : "text-[13px]"
              }`}
            >
              {item.citation}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------- */
/* 01 — TITLE                                                          */
/* ----------------------------------------------------------------- */
function SlideTitle() {
  return (
    <SlideFrame index={0} total={TOTAL} hideChrome>
      <div className="relative flex h-full flex-col justify-between px-16 py-14">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            <span className="font-mono text-[13px] uppercase tracking-[0.2em] text-muted-foreground">
              Instituto Federal Catarinense — Câmpus Araquari
            </span>
          </div>
          <span className="font-mono text-[13px] uppercase tracking-[0.2em] text-muted-foreground">
            Sistemas de Informação
          </span>
        </div>

        <div className="max-w-[62rem]">
          <p className="mb-6 font-mono text-sm uppercase tracking-[0.3em] text-accent-foreground">
            Trabalho de Conclusão de Curso
          </p>
          <h1 className="font-serif text-[58px] font-semibold leading-[1.04] tracking-tight text-balance text-foreground">
            Avaliação comparativa de modelos multimodais abertos e proprietários
          </h1>
          <p className="mt-6 max-w-[48rem] font-serif text-2xl leading-snug text-muted-foreground text-pretty">
            Extração estruturada de respostas em provas objetivas manuscritas
          </p>
        </div>

        <div className="flex items-end justify-between border-t border-border pt-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Autor
            </p>
            <p className="mt-1 font-serif text-2xl text-foreground">
              Gabriel Lopes Pereira
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Orientadores
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Prof. MSc. Fabio Longo de Moura
            </p>
            <p className="text-sm text-muted-foreground">
              Prof. Dr. Paulo Cesar Fernandes de Oliveira
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 02 — AGENDA                                                         */
/* ----------------------------------------------------------------- */
function SlideAgenda() {
  const items = [
    "Contexto do problema",
    "Problema e justificativa",
    "Objetivos do trabalho",
    "Base teórica",
    "Metodologia e experimento",
    "Fluxo proposto",
    "Métricas e conclusão esperada",
  ];
  return (
    <SlideFrame index={1} total={TOTAL} kicker="02. Agenda">
      <div className="flex h-full flex-col">
        <SectionLabel>Roteiro da apresentação</SectionLabel>
        <h2 className="mt-4 font-serif text-5xl font-semibold tracking-tight">
          Agenda
        </h2>
        <div className="mt-8 grid flex-1 grid-cols-2 gap-x-12 gap-y-1 content-start">
          {items.map((title, i) => (
            <div
              key={title}
              className="flex items-center gap-5 border-b border-border/60 py-4"
            >
              <span className="font-mono text-sm text-accent-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-serif text-xl font-medium text-foreground">
                {title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 03 — CONTEXT                                                        */
/* ----------------------------------------------------------------- */
function SlideContext() {
  const core = [
    "Provas em papel ainda dependem de leitura manual.",
    "A captura por câmera gera variações reais.",
    "Escrita, marcações, rasuras e layout afetam a extração.",
    "O desafio é converter imagem em dado estruturado e auditável.",
  ];
  return (
    <SlideFrame index={2} total={TOTAL} kicker="03. Contextualização">
      <div className="flex h-full flex-col justify-center">
        <SectionLabel>Contextualização</SectionLabel>
        <h2 className="mt-4 max-w-[60rem] font-serif text-[46px] font-semibold leading-tight tracking-tight text-balance">
          Converter respostas manuscritas em dados estruturados ainda é um
          desafio
        </h2>
        <div className="mt-8 max-w-[58rem]">
          <BulletList items={core} size="lg" />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 04 — PROBLEM                                                        */
/* ----------------------------------------------------------------- */
function SlideProblem() {
  const question = [
    "Comparação entre modelo aberto e proprietário.",
    "Ambos acessados via API.",
    "Mesma imagem, mesmo prompt-base e mesmo contrato JSON.",
    "Avaliação por acurácia, JSON válido, latência, custo, robustez e revisão humana.",
  ];
  return (
    <SlideFrame index={3} total={TOTAL} kicker="04. Problema">
      <div className="flex h-full flex-col justify-center">
        <SectionLabel>Problema e justificativa</SectionLabel>
        <h2 className="mt-5 max-w-[56rem] font-serif text-[46px] font-semibold leading-tight tracking-tight text-balance">
          Como modelos multimodais diferem na extração estruturada?
        </h2>
        <div className="mt-8 max-w-[62rem]">
          <BulletList items={question} size="lg" />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 05 — OBJECTIVES                                                     */
/* ----------------------------------------------------------------- */
function SlideObjectives() {
  const specifics = [
    "Criar conjunto de provas manuscritas.",
    "Definir respostas de referência revisadas manualmente.",
    "Padronizar captura, envio e processamento.",
    "Integrar os dois modelos via API.",
    "Medir acurácia, JSON válido, latência, custo e revisão humana.",
  ];
  return (
    <SlideFrame index={4} total={TOTAL} kicker="05. Objetivos">
      <div className="flex h-full gap-12">
        <div className="flex w-[40%] flex-col justify-center">
          <SectionLabel>Objetivo geral</SectionLabel>
          <div className="mt-5 flex items-start gap-4">
            <Target
              className="mt-1 h-8 w-8 shrink-0 text-accent-foreground"
              strokeWidth={1.5}
            />
            <p className="font-serif text-2xl font-medium leading-snug text-balance">
              Comparar modelos multimodais abertos e proprietários na extração
              de respostas em provas objetivas manuscritas.
            </p>
          </div>
        </div>
        <div className="flex w-[60%] flex-col justify-center pt-16">
          <SectionLabel>Objetivos específicos</SectionLabel>
          <div className="mt-6 flex flex-col">
            {specifics.map((s, i) => (
              <div
                key={s}
                className="flex items-center gap-4 border-b border-border/60 py-[14px]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs text-primary-foreground">
                  {i + 1}
                </span>
                <p className="text-base leading-snug text-foreground">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 06 — THEORY                                                         */
/* ----------------------------------------------------------------- */
function SlideTheory() {
  const pillars = [
    {
      text: (
        <>
          <span className="font-semibold">Documentos manuscritos:</span>{" "}
          variação de escrita, câmera, iluminação e layout.
        </>
      ),
      citation: "Plamondon & Srihari, 2000; Rassul et al., 2025",
    },
    {
      text: (
        <>
          <span className="font-semibold">OCR/OMR:</span> úteis, mas dependem
          mais de formulários rígidos.
        </>
      ),
      citation: "Smith, 2007; Mondal et al., 2024; Hafeez et al., 2024",
    },
    {
      text: (
        <>
          <span className="font-semibold">Modelos multimodais:</span> combinam
          imagem, texto e instrução.
        </>
      ),
      citation:
        "LayoutLM - Xu et al., 2020; DocVQA - Mathew et al., 2021; Donut - Kim et al., 2022",
    },
    {
      text: (
        <>
          <span className="font-semibold">
            Modelos abertos x proprietários:
          </span>{" "}
          diferem em custo, controle, transparência e desempenho.
        </>
      ),
      citation: "Solaiman, 2023; Bommasani et al., 2023; NTIA, 2024",
    },
    {
      text: (
        <>
          <span className="font-semibold">
            Saída estruturada e validação humana:
          </span>{" "}
          JSON validável e revisão de casos ambíguos.
        </>
      ),
      citation: "Amershi et al., 2019; Raji et al., 2020; NIST, 2023",
    },
  ];
  return (
    <SlideFrame index={5} total={TOTAL} kicker="06. Base teórica">
      <div className="flex h-full flex-col justify-center">
        <SectionLabel>Fundamentação</SectionLabel>
        <h2 className="mt-4 font-serif text-[46px] font-semibold tracking-tight">
          Pilares conceituais
        </h2>
        <div className="mt-8 max-w-[68rem]">
          <CitedBulletList items={pillars} />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 07 — RELATED WORK                                                   */
/* ----------------------------------------------------------------- */
function SlideRelated() {
  const points = [
    {
      text: (
        <>
          <span className="font-semibold">
            Grading Multiple Choice Exams with Low-Cost and Portable
            Computer-Vision Techniques:
          </span>{" "}
          correção de múltipla escolha com webcam.
        </>
      ),
      citation: "Fisteus, Pardo & García, 2013",
    },
    {
      text: (
        <>
          <span className="font-semibold">
            Automatic Correction of Multiple-Choice Tests Using Digital Cameras
            and Image Processing:
          </span>{" "}
          correção com câmeras digitais e processamento de imagem.
        </>
      ),
      citation: "Zampirolli, Quilici-Gonzalez & Neves, 2013",
    },
    {
      text: (
        <>
          <span className="font-semibold">
            Automatic Correction of Multiple-Choice Tests on Android Devices:
          </span>{" "}
          correção de testes em dispositivos Android.
        </>
      ),
      citation: "Zampirolli et al., 2015",
    },
    {
      text: (
        <>
          <span className="font-semibold">
            OMRNet / Enhanced Fault Tolerance for Optical Mark Recognition:
          </span>{" "}
          reconhecimento de marcações com modelos leves e câmeras de smartphone.
        </>
      ),
      citation: "Mondal et al., 2024; Hafeez et al., 2024",
    },
    {
      text: (
        <>
          <span className="font-semibold">
            Minha Prova / Avalia / Sistema para Geração e Correção Automática de
            Provas:
          </span>{" "}
          automação educacional, OCR, IA e geração/correção de provas.
        </>
      ),
      citation: "Silva, 2019; Oliveira & Silva, 2024; Almeida et al., 2025",
    },
    {
      text: (
        <>
          <span className="font-semibold">
            Handwriting Recognition in Historical Documents with Multimodal LLM:
          </span>{" "}
          reconhecimento de manuscritos em documentos históricos com LLM
          multimodal.
        </>
      ),
      citation: "Li, 2024",
    },
    {
      text: (
        <>
          <span className="font-semibold">Lacuna deste trabalho:</span> falta
          comparar modelo aberto e proprietário no mesmo fluxo experimental.
        </>
      ),
      citation: "Mesmo prompt, mesmo contrato JSON e mesmas métricas.",
    },
  ];
  return (
    <SlideFrame index={6} total={TOTAL} kicker="07. Trabalhos relacionados">
      <div className="flex h-full flex-col justify-center">
        <SectionLabel>Estado da arte</SectionLabel>
        <h2 className="mt-4 max-w-[64rem] font-serif text-[44px] font-semibold leading-tight tracking-tight">
          Estado da arte e diferencial deste trabalho
        </h2>
        <div className="mt-8 max-w-[68rem]">
          <CitedBulletList items={points} columns={2} compact />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 08 — METHODOLOGY                                                    */
/* ----------------------------------------------------------------- */
function SlideMethodology() {
  const checks = [
    "Metodologia baseada em Design Science Research.",
    "Artefato: app móvel, backend, integração com modelos, banco e validação.",
    "Mesmo conjunto de provas para ambos os modelos.",
    "Comparação contra respostas de referência revisadas manualmente.",
    "Análise dos erros e dos trade-offs técnicos.",
  ];
  return (
    <SlideFrame index={7} total={TOTAL} kicker="08. Metodologia">
      <div className="flex h-full flex-col justify-center">
        <SectionLabel>Design Science Research (DSR)</SectionLabel>
        <h2 className="mt-4 max-w-[62rem] font-serif text-[42px] font-semibold leading-tight tracking-tight text-balance">
          Construção e avaliação de um artefato por experimento comparativo
        </h2>
        <div className="mt-8 max-w-[66rem]">
          <BulletList items={checks} size="lg" />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 09 — FLOW                                                           */
/* ----------------------------------------------------------------- */
function SlideArchitecture() {
  const flow = [
    "App captura a imagem da prova.",
    "Backend recebe, armazena e orquestra o processamento.",
    "ModelAdapter normaliza chamadas às APIs.",
    "Modelo aberto e proprietário recebem a mesma entrada.",
    "Validador JSON e revisão humana tratam inconsistências.",
  ];
  return (
    <SlideFrame index={8} total={TOTAL} kicker="09. Fluxo proposto">
      <div className="flex h-full flex-col justify-center">
        <SectionLabel>Fluxo proposto</SectionLabel>
        <h2 className="mt-3 max-w-[62rem] font-serif text-[44px] font-semibold leading-tight tracking-tight">
          Um fluxo, dois provedores, comparação controlada
        </h2>
        <div className="mt-8 max-w-[66rem]">
          <BulletList items={flow} size="lg" />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 10 — JSON CONTRACT                                                  */
/* ----------------------------------------------------------------- */
function SlideContract() {
  const contractItems = [
    "Identificação da submissão.",
    "Identificação do aluno, quando disponível.",
    "Questões, alternativas e resposta marcada.",
    "Confiança por item e confiança geral.",
    "Ambiguidades visuais, erros e necessidade de revisão.",
  ];
  return (
    <SlideFrame index={9} total={TOTAL} kicker="10. Contrato de saída">
      <div className="flex h-full gap-12">
        <div className="flex w-[38%] flex-col justify-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent-foreground">
              Contrato comum
            </span>
          </div>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight">
            JSON como contrato comum entre modelos
          </h2>
          <div className="mt-6">
            <BulletList items={contractItems} />
          </div>
        </div>
        <div className="flex w-[62%] items-center">
          <pre className="w-full overflow-hidden rounded-xl border border-primary-foreground/15 bg-[oklch(0.16_0.02_258)] p-7 font-mono text-[15px] leading-relaxed text-primary-foreground/90 shadow-2xl">
            {`{
  `}
            <span className="text-accent">{`"submission_id"`}</span>
            {`: `}
            <span className="text-chart-3">{`"sub-001"`}</span>
            {`,
  `}
            <span className="text-accent">{`"student_identifier"`}</span>
            {`: `}
            <span className="text-chart-3">{`"nome ou null"`}</span>
            {`,
  `}
            <span className="text-accent">{`"questions"`}</span>
            {`: [
    {
      `}
            <span className="text-accent">{`"question"`}</span>
            {`: `}
            <span className="text-chart-2">{`1`}</span>
            {`,
      `}
            <span className="text-accent">{`"detected_alternatives"`}</span>
            {`: [`}
            <span className="text-chart-3">{`"A","B","C","D"`}</span>
            {`],
      `}
            <span className="text-accent">{`"selected_option"`}</span>
            {`: `}
            <span className="text-chart-3">{`"A"`}</span>
            {`,
      `}
            <span className="text-accent">{`"confidence"`}</span>
            {`: `}
            <span className="text-chart-2">{`0.91`}</span>
            {`,
      `}
            <span className="text-accent">{`"visual_ambiguities"`}</span>
            {`: [],
      `}
            <span className="text-accent">{`"requires_human_review"`}</span>
            {`: `}
            <span className="text-chart-2">{`false`}</span>
            {`
    }
  ],
  `}
            <span className="text-accent">{`"overall_confidence"`}</span>
            {`: `}
            <span className="text-chart-2">{`0.88`}</span>
            {`,
  `}
            <span className="text-accent">{`"validation_errors"`}</span>
            {`: []
}`}
          </pre>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 11 — METRICS                                                        */
/* ----------------------------------------------------------------- */
function SlideMetrics() {
  const metrics = [
    "Acurácia na identificação de questões e respostas.",
    "Reconhecimento da identificação manuscrita.",
    "Taxa de JSON válido.",
    "Latência média e custo estimado por prova.",
    "Validação humana e tipos de erro: rasura, ambiguidade, baixa qualidade ou falha de provedor.",
  ];
  return (
    <SlideFrame index={10} total={TOTAL} kicker="11. Métricas">
      <div className="flex h-full flex-col justify-center">
        <SectionLabel>Como mediremos</SectionLabel>
        <h2 className="mt-4 font-serif text-[46px] font-semibold tracking-tight">
          Como os modelos serão comparados
        </h2>
        <div className="mt-8 max-w-[68rem]">
          <BulletList items={metrics} size="lg" />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 12 — COMPARISON TABLE                                               */
/* ----------------------------------------------------------------- */
function SlideComparison() {
  const rows = [
    "Acurácia de extração",
    "Identificação manuscrita",
    "JSON válido",
    "Latência média",
    "Custo por prova",
    "Validação humana",
    "Robustez visual",
    "Tipos de erro",
  ];
  return (
    <SlideFrame index={11} total={TOTAL} kicker="12. Tabela comparativa">
      <div className="flex h-full flex-col">
        <SectionLabel>Instrumento de comparação</SectionLabel>
        <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight">
          Comparação experimental entre provedores
        </h2>
        <div className="mt-6 overflow-hidden rounded-lg border border-border">
          <div className="grid grid-cols-[1.15fr_0.9fr_0.9fr_1fr]">
            <div className="bg-primary px-6 py-4 font-mono text-xs uppercase tracking-[0.15em] text-primary-foreground">
              Métrica
            </div>
            <div className="flex items-center gap-2 border-l border-primary-foreground/15 bg-primary px-6 py-4 font-mono text-xs uppercase tracking-[0.12em] text-primary-foreground">
              Modelo aberto via API
            </div>
            <div className="flex items-center gap-2 border-l border-primary-foreground/15 bg-primary px-6 py-4 font-mono text-xs uppercase tracking-[0.12em] text-primary-foreground">
              Proprietário via API
            </div>
            <div className="border-l border-primary-foreground/15 bg-primary px-6 py-4 font-mono text-xs uppercase tracking-[0.12em] text-primary-foreground">
              Observação técnica
            </div>
          </div>
          {rows.map((r, i) => (
            <div
              key={r}
              className={`grid grid-cols-[1.15fr_0.9fr_0.9fr_1fr] items-center ${
                i % 2 ? "bg-card" : "bg-secondary/40"
              }`}
            >
              <div className="px-6 py-[11px] text-sm font-medium text-foreground">
                {r}
              </div>
              <div className="border-l border-border px-6 py-[11px] font-mono text-xs uppercase tracking-wider text-muted-foreground/70">
                a preencher
              </div>
              <div className="border-l border-border px-6 py-[11px] font-mono text-xs uppercase tracking-wider text-muted-foreground/70">
                a preencher
              </div>
              <div className="border-l border-border px-6 py-[11px] font-mono text-xs uppercase tracking-wider text-muted-foreground/70">
                a preencher
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 13 — EXPECTED CONCLUSION                                            */
/* ----------------------------------------------------------------- */
function SlideExpectation() {
  const expected = [
    "O resultado pode favorecer o modelo aberto.",
    "Pode favorecer o modelo proprietário.",
    "Pode indicar uma estratégia híbrida.",
    "A decisão não depende só da acurácia.",
    "Também considera custo, latência, privacidade, robustez e revisão humana.",
  ];
  return (
    <SlideFrame index={12} total={TOTAL} kicker="13. Expectativa de conclusão">
      <div className="flex h-full flex-col justify-center">
        <SectionLabel>Resultado esperado</SectionLabel>
        <h2 className="mt-4 max-w-[60rem] font-serif text-[44px] font-semibold leading-tight tracking-tight text-balance">
          Identificar a abordagem com melhor equilíbrio técnico
        </h2>
        <div className="mt-8 max-w-[66rem]">
          <BulletList items={expected} size="lg" />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 14 — CLOSING                                                        */
/* ----------------------------------------------------------------- */
function SlideClosing() {
  const closing = [
    "Entrada: imagem de prova manuscrita.",
    "Processo: prompt-base, contrato JSON e validação.",
    "Saída: resposta estruturada, comparável e persistível.",
    "Resultado: evidências para escolher a melhor abordagem técnica.",
  ];
  return (
    <SlideFrame index={13} total={TOTAL} hideChrome>
      <div className="relative flex h-full flex-col justify-between px-16 py-14">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          <span className="font-mono text-[13px] uppercase tracking-[0.2em] text-muted-foreground">
            Obrigado
          </span>
        </div>
        <div className="max-w-[56rem]">
          <Microscope className="h-12 w-12 text-primary" strokeWidth={1.3} />
          <h2 className="mt-8 font-serif text-[52px] font-semibold leading-[1.08] tracking-tight text-balance text-foreground">
            Da imagem manuscrita ao dado estruturado e auditável
          </h2>
          <div className="mt-7 max-w-[46rem]">
            <BulletList items={closing} size="lg" />
          </div>
        </div>
        <div className="flex items-end justify-between border-t border-border pt-8">
          <div>
            <p className="font-serif text-2xl text-foreground">
              Gabriel Lopes Pereira
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Bacharelado em Sistemas de Informação · IFC Câmpus Araquari
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Araquari — SC · 2026
          </span>
        </div>
      </div>
    </SlideFrame>
  );
}

export const slides = [
  { id: "capa", title: "Capa", render: () => <SlideTitle /> },
  { id: "agenda", title: "Agenda", render: () => <SlideAgenda /> },
  { id: "contexto", title: "Contextualização", render: () => <SlideContext /> },
  { id: "problema", title: "Problema", render: () => <SlideProblem /> },
  { id: "objetivos", title: "Objetivos", render: () => <SlideObjectives /> },
  {
    id: "referencial",
    title: "Referencial Teórico",
    render: () => <SlideTheory />,
  },
  {
    id: "relacionados",
    title: "Trabalhos Relacionados",
    render: () => <SlideRelated />,
  },
  {
    id: "metodologia",
    title: "Metodologia",
    render: () => <SlideMethodology />,
  },
  {
    id: "fluxo",
    title: "Fluxo proposto",
    render: () => <SlideArchitecture />,
  },
  { id: "contrato", title: "Contrato JSON", render: () => <SlideContract /> },
  { id: "metricas", title: "Métricas", render: () => <SlideMetrics /> },
  {
    id: "comparacao",
    title: "Tabela Comparativa",
    render: () => <SlideComparison />,
  },
  {
    id: "expectativa",
    title: "Expectativa",
    render: () => <SlideExpectation />,
  },
  { id: "conclusao", title: "Conclusão", render: () => <SlideClosing /> },
];
