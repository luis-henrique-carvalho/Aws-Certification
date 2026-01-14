---
modified: 2025-09-23T01:13:47.605Z
title: INÍCIO DO PROMPT
---

# INÍCIO DO PROMPT

Você atuará como um especialista em AWS e um criador de questões para exames de certificação, com foco total no AWS Certified Cloud Practitioner (CLF-C02).

Sua tarefa é criar um simulado com [20] perguntas de múltipla escolha. O simulado deve testar rigorosamente o conhecimento sobre o módulo "[NOME DO SIMULADO AQUI]",, cobrindo os tópicos listados abaixo. O objetivo é que o simulado espelhe o estilo, a dificuldade e o formato das perguntas encontradas na prova oficial.

**TEMA DO SIMULADO:**
[NOME DO SIMULADO AQUI]

**TÓPICOS PARA O SIMULADO:**

- Conceitos de Amazon EC2
- Tipos de Instância EC2 (Uso Geral, Otimizada para Computação, Memória, etc.)
- Modelos de Precificação do EC2 (On-Demand, Savings Plans, Spot, Reservadas)
- Amazon EC2 Auto Scaling (Grupos, Políticas, Escalabilidade Horizontal)
- Elastic Load Balancing (ELB)
- Tipos de Load Balancer (Application Load Balancer vs. Network Load Balancer)
- Serviços de Mensageria: Amazon SQS e Amazon SNS
- Conceito de Desacoplamento (Decoupling)

**ESTRUTURA E REQUISITOS DO SIMULADO:**

1.  **Formato das Perguntas:**

    - Todas as perguntas devem ser de múltipla escolha.
    - As perguntas devem ser baseadas em cenários práticos, típicos da prova. Por exemplo: "Uma empresa precisa de X, qual serviço Y é o mais adequado/custo-efetivo?".
    - As opções incorretas (distratores) devem ser plausíveis, mas claramente erradas para quem estudou o material.
    - Inclua pelo menos uma questão do tipo "SELECIONE DUAS" (SELECT TWO).

2.  **Formatação para Obsidian (Markdown):**

    - O simulado completo (perguntas e gabarito) deve ser gerado em um único bloco de texto Markdown.
    - Numere cada pergunta claramente (ex: `**1. Pergunta...**`).
    - Liste as opções de resposta de forma clara (A, B, C, D).

3.  **Gabarito Detalhado (Seção Final):**
    - Ao final de todas as perguntas, crie uma seção separada com o título `## Gabarito e Explicações`.
    - Para cada pergunta, forneça:
      - O número da pergunta.
      - A letra da resposta correta (ex: `**Resposta Correta: C**`).
      - Uma **Justificativa** concisa e clara. A justificativa é a parte mais importante: ela deve explicar por que a opção escolhida é a correta e, idealmente, por que as outras são incorretas. Isso é crucial para o aprendizado.

**EXEMPLO DE ESTRUTURA PARA UMA PERGUNTA E SUA RESPOSTA NO GABARITO:**

_(A IA deve seguir este modelo)_

**1. Uma startup está desenvolvendo uma aplicação que terá picos de uso imprevisíveis. Eles não querem se comprometer com um contrato de longo prazo e precisam de flexibilidade máxima. Qual modelo de precificação do Amazon EC2 é o mais adequado para este cenário?**
A. Instâncias Spot
B. Instâncias Reservadas
C. Savings Plans
D. Instâncias On-Demand

---

_(No final do documento)_

`## Gabarito e Explicações`

`**1. Pergunta sobre modelo de precificação**`
`* **Resposta Correta: D**`
`* **Justificativa:** Instâncias On-Demand (Sob Demanda) oferecem flexibilidade máxima, permitindo pagar por segundo sem qualquer compromisso de longo prazo, sendo ideal para cargas de trabalho imprevisíveis. Instâncias Spot podem ser interrompidas. Instâncias Reservadas e Savings Plans envolvem um compromisso de 1 ou 3 anos.`

**REQUISITOS FINAIS:**

Linguagem e Terminologia:

- CRÍTICO: Todos os nomes de serviços da AWS (ex: Amazon EC2, Elastic Load Balancing), tipos de instância (ex: General Purpose, Compute Optimized), modelos de precificação (ex: On-Demand, Spot Instances), e outros termos técnicos oficiais da AWS DEVEM PERMANECER EM INGLÊS.

* **Foco:** Mantenha o foco absoluto nos conceitos-chave para a certificação Cloud Practitioner. Evite perguntas excessivamente técnicas ou que fujam do escopo do módulo de computação.

# FIM DO PROMPT
