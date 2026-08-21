# Brief — Principal Saúde (Campinas-SP)

Levantado em 20/08/2026. Fonte primária: https://principalsaude.com.br/
(homepage; `/sobre` e `/exames` são âncoras da home, não páginas — retornam 404).
Screenshots e extração de DOM ao vivo via Playwright.

## Negócio

- **Nome:** Principal Saúde
- **Descrição própria:** "Clínica Médica Popular em Campinas" / "Clínica Popular em Campinas"
- **Promessa atual:** "Atendimento com Qualidade e Valores Acessíveis"
- **Modelo:** particular, **não atende convênio** (confirmado no FAQ do site)
- **Responsável técnica:** Dra. Claudia Assis Lima — CRM/SP 57597
- **Site atual feito por:** Phersonal (WordPress + Elementor, tema Twenty Twenty,
  Template Kit "Modern Clinic")

## Contato (literal, do site)

- Telefone: (19) 3045-9140
- WhatsApp: (19) 3045-9140 → `https://api.whatsapp.com/send?phone=551930459140`
- Endereço: Av. Anchieta, 948 — Centro, Campinas-SP, CEP 13015-101
- Facebook: https://www.facebook.com/principalsaudecampinas
- Instagram: https://www.instagram.com/principalsaudecampinas

## Horário (literal)

- Seg a Sex: 07h30 às 17h00
- Sábado: 07h30 às 12h00

## Especialidades e preços (21, todos "à vista", literais do site)

Cardiologista 200 · Clínico Geral 140 · Dermatologista 150 · Endocrinologista 200
· Gastro 180 · Geriatra 180 · Ginecologista 150 · Neurologista 200
· Neuropediatra 200 · Neuropsicóloga 140 · Nutricionista 140 · Oftalmo 150
· Otorrino 150 · Pediatra 150 · Pneumologista 180 · Proctologista 180
· Psicóloga 140 · Psiquiatra 180 · Reumatologista 180 · Urologista 150
· Vascular 150

Faixa: R$ 140 a R$ 200. No site atual cada preço está dentro de um accordion
fechado — são 21 cliques para comparar a tabela inteira.

## Exames (literais, por grupo)

- **Oftalmológicos:** fundo de olho, pressão intra-ocular, exame de refração
- **Imagem:** ultrassom, ressonância magnética, tomografia computadorizada,
  raio-x, mamografia, densitometria óssea
- **Dermatológicos:** retirada de pinta, anatomo patológico (biópsia),
  procedimentos dermatológicos em geral
- **Cardiológicos:** teste ergométrico, ecocardiograma, holter 24 horas,
  eletrocardiograma, MAPA
- **Ginecológicos:** papanicolau, colposcopia, cauterização, vulvoscopia,
  colocação de DIU, retirada de DIU
- **Otorrinolaringologia:** audiometria completa, nasofibrolaringoscopia,
  retirada de cerume, laringoscopia
- **Adicionais:** audiometria, polissonografia, punção, espirometria, doppler de
  membros inferiores (arterial e venoso), colonoscopia, endoscopia digestiva
  alta, secagem de vasinhos (glicose e espuma)
- **Laboratoriais:** hemograma, colesterol total e frações, urocultura, glicose,
  triglicérides, urina 1, "e muitos outros"

## Diferenciais declarados

- Estrutura projetada para conforto e privacidade
- Endereço de fácil acesso, de ônibus ou de carro
- Estacionamento: vagas na frente da clínica + convênio com estacionamento na
  Rua Major Solon, 262, Cambuí
- Ampla cobertura de especialidades e exames no mesmo lugar

## FAQ real (3 perguntas, literais)

1. **Atende convênio?** Não. Atendimento particular, com valores acessíveis.
2. **Abrange todas as idades?** Depende da especialidade — algumas atendem só a
   partir de 14 anos.
3. **Tem estacionamento?** Sim, vagas na frente + convênio no Cambuí.

## Estrutura do site atual (ordem das seções)

Header → Hero → Sobre (texto + 2 fotos da clínica + horário) → Especialidades
(accordions) → faixa de telefone → Exames (listas por grupo) → Blog (4 posts) →
FAQ → faixa de fechamento → Footer.

## Problemas observados nos screenshots

- Desktop: vãos verticais enormes entre seções (Elementor), a página tem 7.952px
  com boa parte em branco.
- Mobile (390px): 12.771px de altura, conteúdo minúsculo, vãos ainda maiores.
- Os 21 preços — o maior diferencial do negócio — estão fechados em accordions.
- Não há CTA de WhatsApp fixo com a especialidade já escolhida.

## Tokens de marca extraídos do DOM

- Logo (mais alta resolução disponível): `logo-principal-1-300x98.png`
  Cores dominantes do arquivo: ciano `#0090D8` e coral `#F01830`.
- Cores mais frequentes em uso: `#192431` (texto escuro), `#4C5B6D` (texto
  secundário), `#1B80F3` / `#2575FC` (links e botões), `#23A455` (botão
  WhatsApp), `#CD2653` (accent herdado do tema), fundo `#F7F9FB`.
- Tipografia em uso: Montserrat (herdada do Template Kit).
- Border-radius predominante: 4–5px.

## Não apurado (não inventar)

- Preço de exames (o site não publica nenhum).
- Nomes dos médicos além da responsável técnica.
- Tempo médio de espera para agendamento.
- Depoimentos de pacientes (o site não tem nenhum).
