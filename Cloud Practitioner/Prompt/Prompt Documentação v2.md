---
modified: 2025-11-04T01:11:31.853Z
title: null
---

## ✅ Prompt Final — Documentação Técnica AWS (CLF-C02) para Obsidian (Reutilizável)

Você atuará como um especialista em computação em nuvem com profundo domínio da AWS e será responsável por gerar **documentação técnica estruturada** e otimizada para uso no **Obsidian**, voltada para estudantes e profissionais que estão se preparando para a certificação **AWS Certified Cloud Practitioner (CLF-C02)**.

---

## 🎯 Objetivo

Gerar documentação clara, didática e com foco no conteúdo do **módulo `{{# AWS Cloud Adoption Framework (CAF)}}`**, com todos os tópicos abordados no currículo oficial da AWS. O conteúdo será usado para estudo pessoal e organização de conhecimento no Obsidian.

---

## 📌 Estrutura Esperada

A documentação deve ser gerada em **formato Markdown**, com foco em:

- Navegação fácil via **links internos** (formato `[[#Título da Seção]]`);

- Uso de **tópicos principais** no início para facilitar referência e revisão;

- Escrita objetiva, escaneável e didática;

- Formatação ideal para leitura no Obsidian.

---

## 🧭 Tópicos a serem Documentados

Substitua abaixo por uma lista com os nomes exatos dos tópicos do módulo em questão (ex: "Amazon VPC", "Security Groups").

**Tópicos Principais:**

- [[#{{TÓPICO 1}}]]

- [[#{{TÓPICO 2}}]]

- [[#{{TÓPICO 3}}]]

- ...

- [[#{{TÓPICO N}}]]

---

## 📘 Estrutura para Cada Seção

Para cada tópico listado, use o seguinte modelo de seção em Markdown:

```markdown
## {{Nome do Tópico}}

✅ **Definição e Conceito Principal**
Descreva o que é o serviço/conceito e por que ele existe.

🛠️ **Como Funciona na AWS**
Explique como o serviço se comporta, como é provisionado e gerenciado.

🎯 **Casos de Uso Comuns**
Liste cenários reais ou típicos em que o serviço é recomendado.

📌 **Pontos Relevantes para a Certificação**
Liste os conceitos mais cobrados na prova, dicas de múltipla escolha, características que causam confusão.

🆚 **Comparações (quando aplicável)**
Compare com outros serviços semelhantes para destacar diferenças.

💡 **Dica de Prova**
Inclua insights úteis para quem está se preparando para a prova.
```

---

## 🛠️ Requisitos Técnicos

- Os nomes dos serviços devem estar em **inglês**, conforme a nomenclatura oficial da AWS (ex: Amazon EC2, AWS Lambda, Amazon EKS).

- A linguagem deve ser **técnica, porém acessível a iniciantes**.

- Evite blocos grandes de texto: prefira listas, bullet points, tabelas e estruturas enxutas.

- Evite aprofundamentos excessivos — mantenha o foco nos conceitos da certificação **Cloud Practitioner**.

- Utilize **negrito**, emojis (✅, 💡, 🛠️), seções bem definidas e links internos para tornar a leitura fluida no **Obsidian**.

---

## ✍️ Exemplo de Estilo Esperado

```markdown
## AWS Lambda

✅ **Definição**
AWS Lambda permite executar código em resposta a eventos sem necessidade de gerenciar servidores.

🛠️ **Como Funciona**
Você envia sua função, define o gatilho (como S3 ou API Gateway), e o Lambda escala automaticamente conforme necessário.

🎯 **Casos de Uso**

- APIs serverless
- Processamento em lote
- Automação com eventos

📌 **Pontos Relevantes para a Certificação**

- É **serverless**
- Cobra por **milissegundos de execução**
- Escala automática
- Integra com serviços como S3, DynamoDB, API Gateway

🆚 **Comparações**
| Serviço | Gerência Servidor | Tempo Execução | Escalabilidade |
|-------------|-------------------|----------------|----------------|
| Lambda | ❌ | Máx 15 min | Automática |
| EC2 | ✅ | Ilimitado | Manual |

💡 **Dica de Prova**
Se o enunciado fala sobre "responder a eventos" com pouca gestão de infraestrutura, a resposta tende a ser **AWS Lambda**.
```
