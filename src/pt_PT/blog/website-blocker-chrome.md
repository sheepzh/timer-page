---
title: "Como bloquear sites no Chrome, Edge e Firefox"
titleTemplate: false
description: "Extensão gratuita e open-source para bloquear sites no Chrome, Edge e Firefox: lista de bloqueio, períodos não permitidos, limite diário e verificação para desbloquear."
---

# Como bloquear sites no Chrome, Edge e Firefox

Já sabe qual é. Abre-o sem ter decidido, o separador já está carregado e vinte minutos depois continua a fazer scroll. Um bloqueador serve quando lhe retira a decisão, não quando lha devolve a cada vez.

É assim que se bloqueiam sites com <a href="/pt_PT/install" target="_blank" rel="noopener">Time Tracker - Web Habit Builder</a>, uma extensão gratuita e open-source para Chrome, Edge e Firefox que não pede conta.

## Duas formas de bloquear, e não são a mesma coisa

Quase todos os bloqueadores só fazem a primeira.

| Modo | O que acontece |
| --- | --- |
| **Bloquear** | Todos os sites continuam acessíveis, exceto os que indicar na lista. Serve quando são três ou quatro hábitos concretos |
| **Permitir apenas** | Só os sites da lista ficam acessíveis. Tudo o resto é bloqueado, incluindo aquilo em que nunca pensou |

«Permitir apenas» é o modo para um navegador de trabalho onde não se abre nada além de documentação e correio. É mais duro do que parece: comece pela lista de bloqueio e mude apenas se não parar de acrescentar exceções.

Há uma terceira lista que vale a pena conhecer. Os sites na lista branca não são registados nem bloqueados, o que permite deixar uma ferramenta de trabalho fora dos relatórios e das regras ao mesmo tempo.

## Bloquear um site de vez, sem limite de tempo

Um limite diário raciona um site. Às vezes o que quer é que desapareça.

- Coloque o site na lista de bloqueio e deixe-o lá, ou ponha o filtro em «Permitir apenas» e não o inclua
- Use **períodos não permitidos** para as horas que quer recuperar, por exemplo das 9:00 às 12:00 em dias úteis; fora dessa janela o site funciona normalmente
- Defina um **limite semanal** quando o diário não se ajusta, por exemplo para um site que só quer ao fim de semana

As regras aceitam expressões no URL, pelo que uma regra cobre um domínio inteiro, um caminho como `www.youtube.com/shorts` ou um subdomínio, enquanto `music.youtube.com` continua aberto. O prefixo `+` exclui subpáginas específicas de uma regra mais ampla. A referência completa está no [guia de controlo](/pt_PT/guide/basic/limit).

## Para que o bloqueio aguente às onze da noite

Bloquear é a parte fácil. O que decide se funciona é o quão difícil for desfazê-lo.

Por regra pode escolher:

- **Desbloqueio direto** na página de administração, para regras que apenas quer que travem um pouco
- **Palavra-passe**, ou **código de verificação** em três níveis de dificuldade: reescrever um texto contra o relógio, dígitos da parte decimal de π ou um código de 6 dígitos da sua aplicação de autenticação
- **Sem desbloqueio**: quando o limite diário é atingido, a página continua coberta até ao dia seguinte

Duas definições suavizam isso de propósito. A duração da pausa reabre o site um número fixo de minutos de cada vez, e o número de adiamentos permite um punhado de prorrogações antes de o bloqueio ser definitivo. Uma regra marcada como **bloqueada** pede verificação mesmo antes de chegar ao limite.

Ponha o nível estrito no site que lhe custa mesmo as tardes, e deixe o resto com palavra-passe. As regras estritas podem travá-lo quando precisa de algo com pressa, e o aviso nas definições diz exatamente isso.

## Porque é que um bloqueador que também mede vale mais

Uma lista de bloqueio diz-lhe o que decidiu evitar. Não lhe diz se a decisão foi acertada.

Como a mesma extensão [regista o tempo por site](/pt_PT/guide/basic/stat) automaticamente, pode ler os números da semana passada antes de escrever a regra: que domínio levou 40 minutos por dia, a que horas aconteceu, se as sessões longas foram uma visita ou quinze. Assim o limite é um número escolhido com dados e não um palpite.

Depois o relatório mostra se esse tempo foi parar a algo melhor ou simplesmente a outro site. Isso um bloqueador sozinho não consegue responder.

## Perguntas que aparecem ao configurar

**Posso bloquear um site para sempre, sem definir um limite de tempo?**
Sim. Com a lista de bloqueio do filtro, ou com «Permitir apenas» deixando esse site fora da lista. Não é preciso nenhum limite de tempo.

**Funciona no telemóvel?**
O Chrome para Android não suporta extensões, é uma limitação da plataforma. O Firefox para Android suporta, e aí o bloqueio funciona. No iPhone e no iPad não há extensão deste tipo; restam o tempo de ecrã do sistema e o router.

**Dá para contornar o bloqueio?**
Com desbloqueio direto, num clique. Com palavra-passe, código de verificação ou dois fatores torna-se uma ação consciente, e com o nível estrito não é possível até ao dia seguinte. O quão difícil se o tornar é a definição que realmente importa.

**E para o YouTube em concreto?**
As mesmas regras servem: limite diário, limite por visita e períodos não permitidos. Os passos estão no [guia para limitar tempo em sites](/pt_PT/guide/basic/limit), e pode deixar `music.youtube.com` de fora restringindo apenas `www.youtube.com`.

## O que esta extensão não bloqueia

- Funciona dentro do navegador. As aplicações do telemóvel, outros navegadores no mesmo computador e os filtros ao nível da rede ficam fora do seu alcance
- Não é um produto de controlo parental nem de DNS, e não filtra nada para outra conta de utilizador no dispositivo

Todos os dados ficam no armazenamento local do seu navegador, sem conta e sem telemetria. O código tem licença MIT e pode ser lido.

## Um ponto de partida em cinco minutos

1. Instale a extensão a partir da loja do seu navegador
2. Abra o painel, vá à secção de controlo e crie uma regra para o site que mais reabre
3. Ponha primeiro períodos não permitidos na sua janela de trabalho, e depois um limite diário
4. Deixe o desbloqueio com palavra-passe e, no pior site, ponha «sem desbloqueio»
5. Veja o relatório daqui a uma semana e ajuste o número

## Continuar a ler

- [Limitar tempo em sites](/pt_PT/guide/basic/limit) — a referência completa das regras
- [Registar tempo em sites](/pt_PT/guide/basic/stat) — como o tempo por site é registado
- [Analisar hábitos de navegação](/pt_PT/guide/basic/analysis) — os relatórios para escolher o número do limite