## 🗄️ Bancos de Dados

### **Amazon Redshift**

- **O que é:** Data warehouse totalmente gerenciado para análises em larga escala.
    
- **Como cai:** Questões sobre análises complexas, BI e armazenamento colunar.
    

### **Amazon RDS**

- **O que é:** Banco relacional gerenciado (MySQL, PostgreSQL, etc).
    
- **Como cai:** Perguntas sobre facilidade de gerenciamento, backups automatizados, escalabilidade vertical.
    

### **Amazon DynamoDB**

- **O que é:** Banco NoSQL rápido, serverless.
    
- **Como cai:** Alta performance, escalabilidade automática, uso para key-value e documentos.
    

### **Amazon Aurora**

- **O que é:** Banco relacional compatível com MySQL/PostgreSQL, otimizado pela AWS.
    
- **Como cai:** Alta performance vs. RDS, custo-benefício, replicação automática.
    

### **Amazon DocumentDB**

- **O que é:** Banco orientado a documentos compatível com MongoDB.
    
- **Como cai:** Quando a pergunta cita “compatível com MongoDB” ou “documentos JSON”.
    

### **MemoryDB**

- **O que é:** Banco em memória compatível com Redis.
    
- **Como cai:** Baixa latência extrema, caching distribuído, real-time apps.
    

---

## 🛟 Planos de Suporte AWS

### **Basic**

- Ticket limitado, somente suporte a faturamento.
    

### **Developer**

- Suporte geral, tempo de resposta maior.
    

### **Business**

- Suporte 24/7, acesso ao Trusted Advisor completo.
    

### **Enterprise On-Ramp**

- Para workloads críticas iniciais.
    

### **Enterprise**

- TAM dedicado, suporte premium.
    

**Como cai:** identificar o plano com base no nível de criticidade do sistema.

---

## 🗃️ Armazenamento S3

### **Classes de Armazenamento**

- **Standard:** Uso frequente.
    
- **Standard-IA:** Pouco acessado, mas precisa acesso rápido.
    
- **One Zone-IA:** Pouco acessado e menos crítico.
    
- **Glacier Instant Retrieval:** Arquivos acessados raramente, mas com necessidade de recuperar rápido.
    
- **Glacier Flexible Retrieval:** Arquivamento de longo prazo, recuperação minutos–horas.
    
- **Glacier Deep Archive:** Mais barato, recuperação em horas.
    

**Como cai:** escolher a classe ideal pelo padrão de acesso e custo.

---

## 🧠 Serviços de Computação

### **AWS Lambda**

- Serverless, cobra por execução.
    
- **Como cai:** desencoraja provisionamento de servidores.
    

### **EC2**

- Instâncias virtuais escaláveis.
    
- **Como cai:** escolha de tipo de instância, elasticidade, modelo IaaS.
    

### **Compute Optimizer**

- Recomenda otimizações de desempenho e custo.
    
- **Como cai:** aparece em questões de _right sizing_.
    

### **Regiões & AZs**

- Região = localização geográfica.
    
- AZ = cluster de data centers.
    
- **Como cai:** alta disponibilidade e tolerância a falhas.
    

---

## 💰 Custos e Orçamento

### **Cost Explorer**

- Analisa custos históricos.
    

### **Pricing Calculator**

- Estima custos futuros.
    

### **AWS Budgets**

- Cria alertas de custo.
    

### **Trusted Advisor**

- Recomendações de custo, segurança e performance.
    

**Como cai:** quando a pergunta envolve _otimização de custos_ ou _previsão_.

---

## ☁️ Conceitos de Nuvem

### **Responsabilidade Compartilhada**

- AWS: segurança da nuvem
    
- Cliente: segurança na nuvem  
    **Cai muito.**
    

### **Benefícios da Nuvem**

- Elasticidade, agilidade, pay-as-you-go.
    

### **Modelos de Implementação**

- On-premises, cloud, híbrido.
    

**Como cai:** identificar o modelo mais adequado.

---

## 🔐 Identidade e Segurança

### **IAM**

- Controle de acesso com usuários, grupos, roles.
    
- **Como cai:** proteção de credenciais, princípio do menor privilégio.
    

### **AWS Artifact**

- Relatórios de compliance (ISO, SOC).
    
- **Como cai:** quando a pergunta cita documentos de conformidade.
    

---

## 🤖 Serviços de Inteligência Artificial

- **Lex:** chatbots
    
- **Translate:** tradução de textos
    
- **Comprehend:** NLP, análise de sentimento
    
- **Polly:** texto para fala
    
- **Transcribe:** transcrição de áudio
    
- **Rekognition:** reconhecimento de imagens
    
- **SageMaker:** construir, treinar e implantar modelos de ML
    
- **Textract:** extração automática de texto de documentos
    

**Como cai:** associar cada serviço à sua capacidade principal.

---

## 🛠️ Frameworks

### **AWS CAF**

- Guia de adoção da nuvem (pilares: Pessoas, Governança, Plataforma, etc).
    
- **Como cai:** perguntas sobre transformação organizacional.
    

### **AWS WAF (Well-Architected Framework)**

- Boas práticas em 6 pilares: operacional, segurança, confiabilidade, desempenho, custo e sustentabilidade.
    
- **Como cai:** identificar melhorias ou boas práticas.
    

---

## 🌐 Rede e Conectividade

### **VPC**

Rede virtual isolada.

### **VPN**

Conexão segura entre on-premises e AWS.

### **NAT Gateway**

Permite saída pública para instâncias em sub-redes privadas.

### **VPC Endpoint**

Acesso privado a serviços AWS sem sair para internet.

### **Direct Connect**

Link dedicado físico.

### **Route 53**

DNS gerenciado.

### **CloudFront**

CDN da AWS.

### **CloudFormation**

Infraestrutura como código.

**Como cai:** arquitetura segura, conectividade e isolamento de redes.

---

## 📩 Mensageria

### **SNS**

- Publicação/assinatura (pub/sub).
    
- Alertas, notificações, push.
    

### **SQS**

- Fila de mensagens.
    
- Desacoplamento entre microsserviços.  
    **Cai MUITO.**
    

---

Se quiser, posso **gerar uma versão com ícones**, ou um **resumo ainda mais condensado**, ou até um **flashcard deck** para estudo rápido.