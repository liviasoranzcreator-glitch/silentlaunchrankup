import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { StarryBackground } from "@/components/StarryBackground";

import logoSrc from "@assets/Captura_de_tela_2026-05-21_225959-removebg-preview_1779417673339.png";
import heroVideoSrc from "@assets/mp__(2)_1779417459202.mp4";
import { Gamepad2, BrainCircuit, Map, ShieldCheck, Terminal, Rocket } from "lucide-react";

// Form Validation Schema
const waitlistSchema = z.object({
  email: z.string().email({ message: "Insira um email válido para garantir sua vaga." }),
});

export default function Home() {
  const [hasJoined, setHasJoined] = useState(false);

  const form = useForm<z.infer<typeof waitlistSchema>>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: z.infer<typeof waitlistSchema>) {
    // No real API call, just show success UI
    console.log(values);
    setHasJoined(true);
  }

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <div className="relative min-h-screen text-foreground font-sans overflow-x-hidden">
      <StarryBackground />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md border-b border-white/5 bg-black/40">
        <div className="flex items-center gap-4">
          <img src={logoSrc} alt="RankUP Logo" className="h-10 w-auto" />
          <div className="hidden md:flex items-center gap-2 bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Silent Launch
          </div>
        </div>
        <Button 
          variant="outline" 
          className="font-arcade text-[10px] sm:text-xs border-primary text-primary hover:bg-primary hover:text-white transition-all shadow-[4px_4px_0px_0px_hsl(var(--primary))]"
          onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
          data-testid="button-nav-waitlist"
        >
          JOIN WAITLIST
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center items-center text-center px-4 pt-20 overflow-hidden">
        {/* Background Video blended */}
        <video 
          src={heroVideoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-60 z-[-1]"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-[-1]"></div>

        <motion.div 
          className="max-w-4xl mx-auto z-10 flex flex-col items-center gap-6"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.span variants={fadeIn} className="text-primary font-mono text-sm uppercase tracking-[0.2em] font-semibold border border-primary/50 bg-primary/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
            Transforme sua prática em uma experiência imersiva
          </motion.span>
          
          <motion.h1 
            variants={fadeIn}
            className="font-arcade text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-white drop-shadow-[0_0_15px_rgba(139,92,246,0.8)]"
          >
            SUBINDO DE NÍVEL
          </motion.h1>
          
          <motion.h2 variants={fadeIn} className="text-xl sm:text-2xl text-gray-300 font-semibold max-w-2xl">
            Calma, o RankUP! já está chegando para salvar sua carreira.
          </motion.h2>
          
          <motion.p variants={fadeIn} className="text-gray-400 max-w-2xl text-lg leading-relaxed mb-4">
            Seja um profissional do futuro. Aprenda IA aplicada na sua carreira com cursos práticos. 
            Tudo o que você precisa para arrasar em entrevistas e alavancar seu desempenho no trabalho.
          </motion.p>
          
          <motion.div variants={fadeIn}>
            <Button 
              size="lg"
              className="font-arcade text-xs sm:text-sm bg-primary text-white h-14 px-8 rounded-none border-2 border-white shadow-[6px_6px_0px_0px_#ffffff] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0px_0px_#ffffff] transition-all"
              onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
              data-testid="button-hero-cta"
            >
              Entrar na Waitlist VIP
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 relative z-10 bg-black/40 backdrop-blur-sm border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-arcade text-2xl sm:text-3xl text-primary mb-4">Alcance Fluência em IA</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Ensino dinâmico, real e totalmente personalizado para a sua jornada profissional.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Gamepad2 className="w-10 h-10 text-primary" />}
              title="Gamificação Real"
              description="Ganhe XP, conquiste badges e suba no ranking enquanto resolve problemas de negócios reais."
              delay={0}
            />
            <FeatureCard 
              icon={<Terminal className="w-10 h-10 text-primary" />}
              title="IA Aplicada"
              description="Aprenda a criar agentes autônomos, manipular LLMs e automatizar processos que vão te destacar no mercado."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Map className="w-10 h-10 text-primary" />}
              title="Trilha Personalizada"
              description="Importe seu perfil, defina seus objetivos e receba um roadmap sob medida antes mesmo de criar sua conta."
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* AI Fellowship Section */}
      <section className="py-24 px-4 sm:px-6 relative z-10">
        <div className="max-w-5xl mx-auto bg-card/80 backdrop-blur-lg border border-primary/30 rounded-3xl p-8 sm:p-12 shadow-[0_0_50px_rgba(139,92,246,0.15)]">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-arcade text-2xl sm:text-3xl text-white mb-6">O AI Fellowship</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Um programa part-time para aproximar da indústria pessoas excepcionais que querem melhorar suas habilidades do futuro e acreditam que a Inteligência Artificial pode transformar profundamente o Brasil.
              </p>
              <p className="text-gray-400 text-md">
                Nosso objetivo é aproximar pessoas talentosas que ainda estão em formação acadêmica dos desafios reais da indústria.
              </p>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <StatCard icon={<BrainCircuit />} value="100%" label="Foco em IA" />
              <StatCard icon={<ShieldCheck />} value="Selo" label="Verificação RankUP" />
              <StatCard icon={<Rocket />} value="Hackathon" label="Contínuo" />
              <StatCard icon={<Terminal />} value="Projetos" label="Reais" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="py-32 px-4 sm:px-6 relative z-10 flex flex-col items-center bg-black/60 border-y border-primary/20">
        <motion.div 
          className="max-w-xl w-full text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-arcade text-2xl sm:text-4xl text-white mb-6">GARANTA SUA VAGA</h2>
          <p className="text-gray-400 mb-10 text-lg">Junte-se à lista VIP do nosso Silent Launch e seja um membro fundador.</p>
          
          {hasJoined ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-primary/20 border border-primary text-primary p-6 rounded-2xl flex flex-col items-center gap-4"
            >
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white mb-2 shadow-[0_0_30px_rgba(139,92,246,0.6)]">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white">XP Ganhos!</h3>
              <p>Você está na lista VIP. Fique de olho no seu email.</p>
            </motion.div>
          ) : (
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3 w-full">
              <div className="flex-1 text-left relative">
                <Input 
                  {...form.register("email")}
                  placeholder="Seu melhor email..."
                  className="h-14 bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus-visible:ring-primary focus-visible:border-primary text-lg"
                  data-testid="input-waitlist-email"
                />
                {form.formState.errors.email && (
                  <span className="text-destructive text-sm absolute -bottom-6 left-2">
                    {form.formState.errors.email.message}
                  </span>
                )}
              </div>
              <Button 
                type="submit"
                className="h-14 px-8 font-arcade text-[10px] sm:text-xs bg-primary hover:bg-primary/90 text-white rounded-md shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-2 border-transparent hover:border-white transition-all"
                data-testid="button-submit-waitlist"
              >
                Entrar na Waitlist VIP
              </Button>
            </form>
          )}
          <p className="mt-8 text-xs text-gray-500 font-mono tracking-widest uppercase">* Vagas limitadas para o Silent Launch</p>
        </motion.div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 sm:px-6 relative z-10 max-w-3xl mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-arcade text-2xl text-white mb-3">FAQ</h2>
          <p className="text-primary tracking-widest uppercase font-semibold text-sm">Transparência Total</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="w-full">
            <FaqItem 
              value="item-1" 
              question="Preciso ser um desenvolvedor sênior para participar do RankUP?" 
              answer="Não. Buscamos tinkerers — pessoas que gostam de desmontar sistemas para entender como funcionam." 
            />
            <FaqItem 
              value="item-2" 
              question="Isso é mais um curso de IA em vídeo?" 
              answer="Definitivamente não. Funciona mais como um hackathon contínuo: apresentamos um gargalo real de negócios e você constrói a solução." 
            />
            <FaqItem 
              value="item-3" 
              question="Como funciona a seleção pelo Take Home Project?" 
              answer="Após inscrição na lista VIP, analisaremos seu perfil. Se houver match, enviaremos um desafio técnico para resolver em casa." 
            />
            <FaqItem 
              value="item-4" 
              question="Quanto tempo preciso dedicar?" 
              answer="O programa é part-time, ideal para quem já estuda ou estagia. Alto rendimento, mas você faz sua gestão de tempo." 
            />
            <FaqItem 
              value="item-5" 
              question="Quais ferramentas usaremos?" 
              answer="Frameworks de LLMs, agentes autônomos, automações e ferramentas de BI para transformar dados em narrativas executáveis." 
            />
            <FaqItem 
              value="item-6" 
              question="O RankUP garante contratação?" 
              answer="Não fazemos promessas vazias. Garantimos que você sairá com um portfólio que pouquíssimos candidatos têm e o Selo de Verificação RankUP." 
            />
            <FaqItem 
              value="item-7" 
              question="Por que Silent Launch?" 
              answer="Queremos um grupo inicial seleto e dedicado, que vai refinar as trilhas antes de abrirmos ao público geral. Os primeiros entram como membros fundadores." 
            />
          </Accordion>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 border-t border-white/10 bg-black relative z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <h2 className="font-arcade text-xl sm:text-2xl text-white mb-8 max-w-2xl leading-relaxed">
            PRONTO PARA SE TORNAR UM MEMBRO FUNDADOR?
          </h2>
          
          <Button 
            size="lg"
            className="mb-16 font-arcade text-xs bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white h-14 px-8 rounded-none shadow-[4px_4px_0px_0px_hsl(var(--primary))] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
            onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
            data-testid="button-footer-cta"
          >
            Garantir Vaga no Waitlist
          </Button>

          <div className="flex flex-col sm:flex-row gap-6 items-center mb-16 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <p className="text-sm font-semibold uppercase tracking-wider">Em breve disponível em:</p>
            <div className="flex gap-4">
              <div className="border border-white/20 px-4 py-2 rounded-lg text-xs font-semibold">App Store</div>
              <div className="border border-white/20 px-4 py-2 rounded-lg text-xs font-semibold">Google Play</div>
            </div>
          </div>

          <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-sm border-t border-white/5 pt-8">
            <img src={logoSrc} alt="RankUP Logo" className="h-6 w-auto opacity-50" />
            <p>© 2026 RankUP. Construindo o futuro da IA no Brasil.</p>
            <p>All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Subcomponents

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      viewport={{ once: true }}
    >
      <Card className="bg-card/40 backdrop-blur-md border-primary/30 h-full hover:border-primary hover:bg-card/60 transition-colors group">
        <CardHeader>
          <div className="mb-4 p-3 bg-primary/10 rounded-xl w-fit group-hover:scale-110 transition-transform">
            {icon}
          </div>
          <CardTitle className="text-xl text-white">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-400 leading-relaxed">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode, value: string, label: string }) {
  return (
    <div className="bg-black/40 border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-2">
      <div className="text-primary">{icon}</div>
      <div className="text-2xl font-bold text-white font-mono">{value}</div>
      <div className="text-xs text-gray-400 uppercase tracking-wider">{label}</div>
    </div>
  );
}

function FaqItem({ value, question, answer }: { value: string, question: string, answer: string }) {
  return (
    <AccordionItem value={value} className="border-white/10">
      <AccordionTrigger className="text-left text-lg font-medium hover:text-primary transition-colors data-[state=open]:text-primary">
        {question}
      </AccordionTrigger>
      <AccordionContent className="text-gray-400 text-base leading-relaxed pb-6">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
}
