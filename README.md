# 🍕 MonteAqui | Plataforma Exclusiva de Pizzas Customizadas em 3D

> **O MonteAqui transforma a compra de pizza em uma experiência visual, gamificada e altamente personalizada, conectando pizzarias locais a clientes que buscam exatamente o que querem comer.**

---

## 🎯 A Dor do Mercado & Nossa Solução

*   **O Problema:** Pedir pizza por aplicativos tradicionais é uma experiência monótona e engessada. O usuário não sabe o tamanho real das porções, não consegue visualizar alterações de ingredientes de forma clara e as pizzarias operam em um ecossistema de marketplace saturado e sem diferenciação.
*   **A Solução (Nosso MVP):** Uma plataforma B2B2C onde o cliente monta sua pizza ingrediente por ingrediente, visualizando o resultado em **tempo real através de uma interface 3D interativa**. Para as pizzarias, entregamos um dashboard de gestão robusto (SaaS) com controle de estoque inteligente e geolocalização.

---

## 🚀 Funcionalidades do MVP (Mínimo Produto Viável)

### 👤 Experiência do Cliente (B2C)
*   **Criador de Pizza 3D Dinâmico:** Interface interativa de passo a passo (massa, molho, borda recheada e até 30 coberturas) com renderização estilizada em tempo real.
*   **Logística Inteligente:** Integração com consultas geoespaciais (PostGIS) para listar apenas pizzarias que atendem ao raio de entrega do usuário.
*   **Gamificação & Comunidade:** Sistema inicial de missões, níveis de XP e um feed de "criações sociais" para descobrir e salvar combinações feitas por outros usuários.

### 🏪 Ferramental para Pizzarias (B2B)
*   **Admin Dashboard:** Painel analítico para acompanhar o faturamento, fila de pedidos em tempo real e atualização instantânea de estoque de insumos.
*   **Precificação Dinâmica:** Motor de cálculo automático baseado na quantidade exata de ingredientes selecionados pelo cliente.

---

## 🛠️ Arquitetura Tecnológica (Tech Stack)

A engenharia do ecossistema foi desenhada para suportar alta escalabilidade com baixo custo operacional neste estágio inicial:

*   **Backend:** Python & Flask (API REST ágil e modular)
*   **Banco de Dados:** Supabase & PostgreSQL (com extensão PostGIS para inteligência geográfica)
*   **Frontend Web:** React, TypeScript, Vite e **React Three Fiber (Three.js)** para a motor gráfico 3D.
*   **Frontend Mobile:** React Native & Expo (Estrutura base pronta para expansão cross-platform).

---

## 📂 Estrutura do Projeto (Monorepo)

-   `./backend`: Servidor da API que centraliza as regras de negócio, validação de limites de insumos e geração de tokens de entrega seguros.
-   `./frontend-web`: Aplicação Web principal contendo o motor 3D e o portal de administração B2B.
-   `./frontend-mobile`: Aplicativo mobile em estágio de *starter template*, já estruturado com design system e navegação nativa.

---


## 📈 Próximos Passos & Visão de Futuro
- [ ] Integração de gateway de pagamento splitado (pizzaria / plataforma).
- [ ] Implementação completa das telas de checkout no ambiente mobile.
- [ ] Evolução dos modelos 3D usando texturas geradas por IA procedimental para maior realismo dos ingredientes.
