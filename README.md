# FinAutomate - Cockpit Executivo de Tecnologia

![Status do Projeto](https://img.shields.io/badge/Status-MVP_Completo-emerald) ![Tech Stack](https://img.shields.io/badge/Stack-React_19_|_Vite_|_Tailwind-blue)

> **Contexto:** Projeto desenvolvido como prova de conceito (PoC) para a posição de **Diretor de Tecnologia e Inovação**.

## 🎯 Objetivo do Projeto
Demonstrar capacidade de execução técnica e visão de produto ao resolver um problema real de C-Level: **Visibilidade Unificada**.

Este dashboard centraliza três pilares críticos da gestão executiva:
1.  **Gestão Financeira (CAPEX):** Controle de orçamento de grandes projetos (>R$ 300MM).
2.  **Eficiência Operacional:** Telemetria de Open Finance e APIs em tempo real.
3.  **Governança & Risco:** Monitoramento contínuo de ameaças e compliance (Bacen/LGPD).

---

## 🚀 Live Demo
Acesse a aplicação rodando em produção:
**[LINK_DO_SEU_PROJETO_AQUI]** (Preencheremos após o deploy)

---

## 🏗️ Arquitetura & Decisões Técnicas

Embora seja um frontend demo, a arquitetura segue padrões de escala empresarial:

*   **Frontend:** React 19 + TypeScript (Tipagem estrita para segurança).
*   **Estilização:** Tailwind CSS v4 (Performance e manutenibilidade de Design System).
*   **Simulação de Dados:** Motores estatísticos customizados (`src/data/simulation.ts`) que geram cenários de Big Data realistas, não apenas dados estáticos.
*   **UX/UI:** Interface "Clean Enterprise" focada em legibilidade de dados para tomada de decisão rápida.

## 📂 Estrutura de Módulos (Domínios)

*   `/dashboard`: Visão agregada para o CIO/CTO.
*   `/projects`: PMO Estratégico e acompanhamento de Budget.
*   `/risks`: Matriz de Risco (Probabilidade x Impacto) e Planos de Mitigação.
*   `/open-finance`: Monitoramento de ecossistema de parceiros e Gateway.

---

## 💻 Como Rodar Localmente

1.  Clone o repositório:
    ```bash
    git clone https://github.com/seu-usuario/finautomate.git
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Execute o servidor de desenvolvimento:
    ```bash
    npm run dev
    ```

---

**Autor:** Rafael Rodrigues
*Candidato à Diretoria de Tecnologia e Inovação*