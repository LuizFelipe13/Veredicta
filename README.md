⚖️ Veredicta PRO - IA Jurídica

O Veredicta PRO é uma plataforma Full Stack projetada para auxiliar advogados e profissionais do direito na criação de roteiros virais para redes sociais. Utilizando o poder da Inteligência Artificial (OpenAI), o sistema transforma temas jurídicos complexos em narrativas persuasivas e estruturadas para vídeos de curta duração (Reels, TikTok e Shorts).
🚀 Tecnologias Utilizadas


O projeto foi construído utilizando uma stack moderna e robusta, focando em performance e escalabilidade:

    Frontend: React.js com TypeScript e Vite.

    Backend: .NET 9 (ASP.NET Core Web API) em C#.

    IA: Integração com a API da OpenAI (GPT-4o/GPT-3.5) via biblioteca Betalgo.OpenAI.

    Estilização: CSS3 Avançado com foco em Glassmorphism e Responsividade.

    Versionamento: Git e GitHub.

✨ Funcionalidades Principais

    Interface Estilo Chat: Experiência de usuário fluida e minimalista, inspirada em grandes ferramentas de IA como ChatGPT e Gemini.

    Gestão de Histórico: Sidebar lateral para organização e alternância entre diferentes contextos de conversas.

    Design Responsivo: Interface adaptável para Desktop e Mobile, incluindo menu lateral retrátil (hambúrguer).

    Segurança de Credenciais: Implementação de User Secrets no .NET para garantir que chaves de API nunca sejam expostas em repositórios públicos.

    UX/UI Premium: Layout "Dark Mode" com foco em legibilidade e autoridade visual.

🛠️ Arquitetura do Projeto

O sistema utiliza uma abordagem de desacoplamento entre Front e Back:

    Veredicta.Server (C#): Atua como o cérebro da aplicação, gerenciando as requisições, aplicando regras de negócio e comunicando-se de forma assíncrona com os serviços da OpenAI.

    Veredicta.Client (React/TS): Uma SPA (Single Page Application) rápida e reativa que gerencia o estado das mensagens e a renderização em tempo real.

    <img width="767" height="641" alt="image" src="https://github.com/user-attachments/assets/169a8c5e-6f5c-495e-902f-1f21f4fed352" />

    🔧 Como Rodar o Projeto
Pré-requisitos

    .NET 9.0 SDK

    Node.js (v18 ou superior)

    Uma chave de API da OpenAI

Instalação

    Clone o repositório:
    Bash

    git clone https://github.com/LuizFelipe13/Veredicta.git

    Configure sua API Key (Backend):
    No diretório do servidor, utilize o User Secrets para maior segurança:
    Bash

    dotnet user-secrets set "OpenAIServiceOptions:ApiKey" "SUA_CHAVE_AQUI"

    Rodar o Backend:
    Bash

    dotnet run

    Rodar o Frontend:
    Bash

    npm install
    npm run dev

👨‍💻 Autor

Luiz Felipe
Analista de Sistemas e Desenvolvedor Full Stack
LinkedIn: https://www.linkedin.com/in/luiz-felipe-pereira-alcebiades/
