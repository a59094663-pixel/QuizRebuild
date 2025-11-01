import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

type WelcomeOption = {
  icon: string;
  title: string;
  subtitle: string;
};

type Question = {
  id: number;
  progress?: number;
  title: string;
  subtitle?: string | null;
  type?: string;
  result?: string;
  options?: string[] | WelcomeOption[];
  info?: Array<{ text: string; selectable: boolean }>;
};

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});

  const questions: Question[] = [
    {
      id: 0,
      type: "welcome",
      title: "Me responda uma coisa...",
      subtitle: "Você gostaria de economizar até 70% na compra de perfumes importados originais para o seu uso próprio, ter acesso facilitado as fontes dos donos lojas de shopping e descobrir um jeito simples de ainda fazer Renda extra?",
      options: [
        {
          icon: "💰",
          title: "70% de Economia",
          subtitle: "Economize até 70% em perfumes importados originais"
        },
        {
          icon: "💸",
          title: "Renda Extra",
          subtitle: "Jeito simples de fazer renda extra com perfumes"
        }
      ] as WelcomeOption[]
    },
    {
      id: 1,
      progress: 20,
      title: "De quem você comprava perfumes importados até este momento?",
      options: [
        "Sites e lojas no Brasil",
        "Comprava do Paraguai",
        "De um conhecido"
      ]
    },
    {
      id: 2,
      progress: 40,
      title: "Você já cogitou revender perfumes importados e viver disso ou tá satisfeito como consumidor, mas tem interesse de comprar mais barato?",
      options: [
        "Já cogitei revender perfumes importados",
        "Pretendo apenas economizar em minhas compras pessoais"
      ]
    },
    {
      id: 3,
      progress: 60,
      title: "O Naipers Club vai te oferecer:",
      subtitle: null,
      options: [
        "até 70% de economia",
        "possibilidade de fazer até R$ 1.000,00 de renda extra",
        "Cota de compra de 5 perfumes por mês sem exigência de pedido mínimo",
        "Acesso a área de membros com aulas caso pense em algum momento começar a revender"
      ],
      info: [
        { text: "Maravilha, parece ser muito bom!", selectable: true },
        { text: "Me prova que vale a pena", selectable: true }
      ]
    },
    {
      id: 4,
      progress: 80,
      title: "Veja o que os membros do clube estão falando do NAIPER'S CLUB",
      type: "testimonials",
      options: [
        "Também quero receber meus códigos e crescer o grande movimento!",
        "Vou deixar essa oportunidade..."
      ]
    },
    {
      id: 5,
      progress: 100,
      type: "result",
      title: "Com base nas suas respostas, sua chance de poupar muita grana em suas compras pessoais e lucrar com perfumes importados é:",
      result: "ALTA!",
      subtitle: "Você está literalmente pront(a) para dar o próximo passo e se tornar um consumidor inteligente e destravar mais uma fonte de renda."
    }
  ];

  const currentQuestion = questions[step];

  const handleAnswer = (answer: any) => {
    setAnswers({ ...answers, [step]: answer });
    
    if (step < questions.length - 1) {
      setTimeout(() => setStep(step + 1), 300);
    } else {
      setTimeout(() => setStep(step + 1), 1000);
    }
  };

  if (step >= questions.length) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Veja a Transformação
            </h1>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-red-950/20 border-2 border-red-900/30 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-red-900/40 flex items-center justify-center text-2xl">
                  ✕
                </div>
                <h3 className="text-2xl font-bold text-red-400">Antes</h3>
              </div>
              <ul className="space-y-4 text-white/80">
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <span>Gastava em lojas caríssimas</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <span>Pagava preços absurdos</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-950/20 border-2 border-green-700/30 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-green-700/40 flex items-center justify-center text-2xl">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-green-400">Depois</h3>
              </div>
              <ul className="space-y-4 text-white/80">
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Economizo economizando até 70%</span>
                </li>
                <li className="flex gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Acesso direto da fábrica direto do fornecedor</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center space-y-6">
            <Button
              size="lg"
              className="w-full md:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-12 py-6 rounded-xl"
              data-testid="button-purchase"
            >
              COMPRAR AGORA POR 12x DE R$ 52,37
            </Button>

            <div className="text-sm text-white/60">
              <p className="mb-4 font-semibold">O que você vai receber:</p>
              <ul className="space-y-2 max-w-2xl mx-auto text-left">
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Acesso Imediato a área de membros, com aulas práticas e objetivas que vão te ensinar a atrair clientes...</span>
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Acesso Imediato a Comunidade no WhatsApp para ter acesso a demais alunos...</span>
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Entre em um Acervo de Zapzap já Toda as técnicas, mensagens prontas para...</span>
                </li>
              </ul>
            </div>

            <div className="text-center pt-6">
              <p className="text-2xl font-bold text-primary mb-2">Naiper's Club</p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-12 py-6 rounded-xl"
                data-testid="button-purchase-bottom"
              >
                COMPRAR AGORA POR 12x DE R$ 52,37
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentQuestion.type === "welcome") {
    const welcomeOptions = currentQuestion.options as WelcomeOption[];
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
        <div className="max-w-3xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
              NAIPER'S<br />CLUB
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {currentQuestion.title}
            </h2>
            <p className="text-lg text-white/80 mb-12">
              {currentQuestion.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {welcomeOptions.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option.title)}
                className="bg-white/5 border-2 border-white/10 hover:border-primary/50 hover:bg-white/10 rounded-2xl p-8 text-left transition-all duration-200"
                data-testid={`button-option-${idx}`}
              >
                <div className="text-5xl mb-4">{option.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-2">
                  {option.title}
                </h3>
                <p className="text-white/70">
                  {option.subtitle}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (currentQuestion.type === "result") {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
        <div className="max-w-2xl w-full">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-white/60">Pergunta 5 de 5</span>
              <span className="text-sm font-semibold text-primary">{currentQuestion.progress}%</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-yellow-500 transition-all duration-500"
                style={{ width: `${currentQuestion.progress}%` }}
              />
            </div>
          </div>

          <div className="text-center space-y-8">
            <h2 className="text-2xl md:text-3xl font-bold">
              {currentQuestion.title}
            </h2>

            <div className="relative inline-block">
              <div className="w-48 h-48 mx-auto rounded-full border-8 border-primary flex items-center justify-center bg-primary/10">
                <span className="text-5xl font-black text-primary">100%</span>
              </div>
            </div>

            <h1 className="text-6xl md:text-7xl font-black text-primary">
              {currentQuestion.result}
            </h1>

            <p className="text-lg text-white/80 max-w-xl mx-auto">
              {currentQuestion.subtitle}
            </p>

            <Button
              onClick={() => handleAnswer("continue")}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-12 py-4 rounded-xl mt-8"
              data-testid="button-continue"
            >
              Avançar
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (currentQuestion.type === "testimonials") {
    const stringOptions = currentQuestion.options as string[];
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
        <div className="max-w-3xl w-full">
          <div className="mb-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                NAIPER'S<br />CLUB
              </h1>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-white/60">Pergunta 4 de 5</span>
              <span className="text-sm font-semibold text-primary">{currentQuestion.progress}%</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-yellow-500 transition-all duration-500"
                style={{ width: `${currentQuestion.progress}%` }}
              />
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            {currentQuestion.title}
          </h2>

          <div className="mb-12 bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
            <p className="text-white/60 mb-2">[Vídeos de depoimentos dos membros]</p>
            <p className="text-sm text-white/40">Imagens de WhatsApp com depoimentos</p>
          </div>

          <div className="space-y-4">
            {stringOptions.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-xl transition-all duration-200 flex items-center gap-3"
                data-testid={`button-option-${idx}`}
              >
                <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-left">{option}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const stringOptions = currentQuestion.options as string[];

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
            NAIPER'S<br />CLUB
          </h1>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white/60">Pergunta {currentQuestion.id} de 5</span>
            <span className="text-sm font-semibold text-primary">{currentQuestion.progress}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-yellow-500 transition-all duration-500"
              style={{ width: `${currentQuestion.progress}%` }}
            />
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          {currentQuestion.title}
        </h2>

        <div className="space-y-4 mb-8">
          {currentQuestion.id === 3 ? (
            <>
              {stringOptions.map((option, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 border-2 border-white/20 rounded-xl px-6 py-4 flex items-center gap-3"
                  data-testid={`info-${idx}`}
                >
                  <div className="w-6 h-6 rounded-full bg-black border-2 border-white/40 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90">{option}</span>
                </div>
              ))}
              
              <div className="mt-8 space-y-4">
                {currentQuestion.info?.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(item.text)}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-xl transition-all duration-200 flex items-center gap-3"
                    data-testid={`button-option-${idx}`}
                  >
                    <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="text-left">{item.text}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            stringOptions.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-xl transition-all duration-200 flex items-center gap-3"
                data-testid={`button-option-${idx}`}
              >
                <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-left">{option}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
