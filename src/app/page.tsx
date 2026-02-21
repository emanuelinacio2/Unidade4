"use client";

import { useState } from "react";

const sections = [
  {
    id: "introducao",
    title: "Introdução",
    icon: "📖",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "desenvolvimento",
    title: "Desenvolvimento",
    icon: "💻",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "fases",
    title: "Fases",
    icon: "📊",
    color: "from-orange-500 to-yellow-500",
  },
  {
    id: "conclusao",
    title: "Conclusão",
    icon: "🎯",
    color: "from-green-500 to-emerald-500",
  },
];

const fases = [
  {
    numero: 1,
    titulo: "Planejamento",
    descricao: "Definição de requisitos, escopo e objetivos do projeto.",
    icone: "📋",
  },
  {
    numero: 2,
    titulo: "Análise",
    descricao: "Estudo das necessidades e definição da arquitetura do sistema.",
    icone: "🔍",
  },
  {
    numero: 3,
    titulo: "Design",
    descricao: "Criação de protótipos, wireframes e design da interface.",
    icone: "🎨",
  },
  {
    numero: 4,
    titulo: "Implementação",
    descricao: "Desenvolvimento do código e funcionalidades do software.",
    icone: "⚙️",
  },
  {
    numero: 5,
    titulo: "Testes",
    descricao: "Validação, correção de bugs e garantia de qualidade.",
    icone: "🧪",
  },
  {
    numero: 6,
    titulo: "Implantação",
    descricao: "Lançamento do software em ambiente de produção.",
    icone: "🚀",
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("introducao");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-slate-700">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="text-2xl font-bold text-white flex items-center gap-2">
            <span className="text-3xl">💡</span> MeuProjeto
          </div>
          <div className="flex gap-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  activeSection === section.id
                    ? `bg-gradient-to-r ${section.color} text-white shadow-lg`
                    : "text-gray-300 hover:text-white hover:bg-slate-700"
                }`}
              >
                <span className="mr-2">{section.icon}</span>
                {section.title}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 px-8 pb-16">
        {/* Introdução */}
        {activeSection === "introducao" && (
          <section className="max-w-5xl mx-auto animate-fadeIn">
            <div className="text-center mb-12">
              <span className="text-6xl mb-4 block">📖</span>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Introdução
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-lg rounded-3xl p-10 border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">🎯</span>
                Visão Geral do Projeto
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Este software foi desenvolvido com o objetivo de demonstrar as melhores práticas 
                de desenvolvimento moderno, utilizando tecnologias de ponta como <span className="text-cyan-400 font-semibold">Next.js</span>, 
                <span className="text-blue-400 font-semibold"> TypeScript</span> e <span className="text-purple-400 font-semibold">Tailwind CSS</span>.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-700/50 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">🎯 Objetivo</h3>
                  <p className="text-gray-400">
                    Criar uma aplicação web moderna, escalável e de fácil manutenção.
                  </p>
                </div>
                <div className="bg-slate-700/50 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">👥 Público-Alvo</h3>
                  <p className="text-gray-400">
                    Desenvolvedores e equipes que buscam soluções eficientes.
                  </p>
                </div>
                <div className="bg-slate-700/50 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">⚡ Tecnologias</h3>
                  <p className="text-gray-400">
                    Next.js 15, TypeScript, Tailwind CSS, React 19.
                  </p>
                </div>
                <div className="bg-slate-700/50 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">📈 Benefícios</h3>
                  <p className="text-gray-400">
                    Performance otimizada, SEO melhorado e experiência do usuário superior.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Desenvolvimento */}
        {activeSection === "desenvolvimento" && (
          <section className="max-w-5xl mx-auto animate-fadeIn">
            <div className="text-center mb-12">
              <span className="text-6xl mb-4 block">💻</span>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Desenvolvimento
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-8">
              <div className="bg-slate-800/50 backdrop-blur-lg rounded-3xl p-10 border border-slate-700">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">🏗️</span>
                  Arquitetura do Sistema
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  O projeto segue uma arquitetura moderna baseada em componentes, utilizando 
                  o padrão de renderização híbrida do Next.js para otimizar performance e SEO.
                </p>
                
                <div className="bg-slate-900 rounded-xl p-6 font-mono text-sm">
                  <div className="text-green-400 mb-2">// Estrutura do Projeto</div>
                  <div className="text-gray-300">
                    <div>📁 src/</div>
                    <div className="ml-4">📁 app/</div>
                    <div className="ml-8">📄 page.tsx <span className="text-purple-400">// Página principal</span></div>
                    <div className="ml-8">📄 layout.tsx <span className="text-purple-400">// Layout global</span></div>
                    <div className="ml-8">📄 globals.css <span className="text-purple-400">// Estilos</span></div>
                    <div>📁 public/ <span className="text-purple-400">// Assets estáticos</span></div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
                  <div className="text-4xl mb-4">⚛️</div>
                  <h3 className="text-xl font-bold text-white mb-2">React 19</h3>
                  <p className="text-gray-400">Biblioteca para construção de interfaces interativas.</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-6 border border-blue-500/30">
                  <div className="text-4xl mb-4">🔷</div>
                  <h3 className="text-xl font-bold text-white mb-2">TypeScript</h3>
                  <p className="text-gray-400">Tipagem estática para código mais seguro.</p>
                </div>
                <div className="bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-2xl p-6 border border-cyan-500/30">
                  <div className="text-4xl mb-4">🎨</div>
                  <h3 className="text-xl font-bold text-white mb-2">Tailwind CSS</h3>
                  <p className="text-gray-400">Framework CSS utilitário para estilização rápida.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Fases */}
        {activeSection === "fases" && (
          <section className="max-w-5xl mx-auto animate-fadeIn">
            <div className="text-center mb-12">
              <span className="text-6xl mb-4 block">📊</span>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Fases do Projeto
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto rounded-full"></div>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 via-yellow-500 to-green-500 rounded-full hidden md:block"></div>
              
              <div className="space-y-6">
                {fases.map((fase, index) => (
                  <div
                    key={fase.numero}
                    className="relative md:pl-20 group"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-6 w-5 h-5 bg-orange-500 rounded-full border-4 border-slate-900 hidden md:block group-hover:scale-125 transition-transform"></div>
                    
                    <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700 hover:border-orange-500/50 transition-all hover:transform hover:scale-[1.02]">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center text-2xl shrink-0">
                          {fase.icone}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 bg-orange-500/20 text-orange-400 text-sm font-semibold rounded-full">
                              Fase {fase.numero}
                            </span>
                            <h3 className="text-xl font-bold text-white">{fase.titulo}</h3>
                          </div>
                          <p className="text-gray-400">{fase.descricao}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Conclusão */}
        {activeSection === "conclusao" && (
          <section className="max-w-5xl mx-auto animate-fadeIn">
            <div className="text-center mb-12">
              <span className="text-6xl mb-4 block">🎯</span>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Conclusão
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-lg rounded-3xl p-10 border border-slate-700 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">✅</span>
                Resultados Alcançados
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Este projeto demonstrou com sucesso a implementação de uma aplicação web moderna,
                seguindo as melhores práticas de desenvolvimento e utilizando tecnologias atualizadas
                do ecossistema JavaScript/TypeScript.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-4 bg-green-500/10 rounded-xl p-4 border border-green-500/30">
                  <div className="text-3xl">✅</div>
                  <div>
                    <h4 className="font-semibold text-white">Performance Otimizada</h4>
                    <p className="text-gray-400 text-sm">Carregamento rápido e renderização eficiente</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-green-500/10 rounded-xl p-4 border border-green-500/30">
                  <div className="text-3xl">✅</div>
                  <div>
                    <h4 className="font-semibold text-white">Código Limpo</h4>
                    <p className="text-gray-400 text-sm">Manutenibilidade e legibilidade</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-green-500/10 rounded-xl p-4 border border-green-500/30">
                  <div className="text-3xl">✅</div>
                  <div>
                    <h4 className="font-semibold text-white">Design Responsivo</h4>
                    <p className="text-gray-400 text-sm">Adaptável a todos os dispositivos</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-green-500/10 rounded-xl p-4 border border-green-500/30">
                  <div className="text-3xl">✅</div>
                  <div>
                    <h4 className="font-semibold text-white">Escalabilidade</h4>
                    <p className="text-gray-400 text-sm">Preparado para crescimento</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl p-10 border border-green-500/30 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">🚀 Próximos Passos</h3>
              <p className="text-gray-300 mb-6">
                Continue explorando e expandindo este projeto com novas funcionalidades!
              </p>
              <div className="flex justify-center gap-4 flex-wrap">
                <span className="px-4 py-2 bg-slate-800 rounded-full text-gray-300">+ Autenticação</span>
                <span className="px-4 py-2 bg-slate-800 rounded-full text-gray-300">+ API Backend</span>
                <span className="px-4 py-2 bg-slate-800 rounded-full text-gray-300">+ Banco de Dados</span>
                <span className="px-4 py-2 bg-slate-800 rounded-full text-gray-300">+ Deploy</span>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-8 text-center text-gray-400">
        <p>© 2026 MeuProjeto - Desenvolvido com ❤️ usando Next.js</p>
      </footer>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}