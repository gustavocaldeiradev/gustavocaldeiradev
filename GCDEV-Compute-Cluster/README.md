![GCDEV Compute Cluster — um coordenador ligado a três PCs na rede local](./cluster.svg)

**Português | [English](./README.en.md)**

# GCDEV Compute Cluster

## Vários PCs. Um só painel.

**Em desenvolvimento para Windows 10 e 11 x64** · **Alpha 0.3.0** · Atualizado a 31 de dezembro de 2026

O teu PC está ocupado a analisar código. O da sala está livre. E se pudesses pôr o segundo a trabalhar sem sair da secretária?

Estou a desenvolver o **GCDEV Compute Cluster**, uma aplicação que permite interligar computadores numa rede local e coordenar tarefas de processamento e inteligência artificial a partir de um único painel. O objetivo é aproveitar melhor o hardware que já temos, incluindo computadores mais antigos.

## Evolução do projeto

| Versão | Principais avanços |
| --- | --- |
| Alpha 0.1 | Primeira base de computação distribuída, com um coordenador, agentes na rede local e associação temporária dos computadores. |
| Alpha 0.2 | Evolução da comunicação entre nós, autorizações persistentes, reconexão automática, distribuição de tarefas e integração local com o Ollama. |
| **Alpha 0.3.0** | Trabalho de IA em equipa, com vários modelos a contribuir para uma resposta integrada; melhorias na gestão de memória, monitorização e recuperação da ligação após mudanças de IP. |

## O que já é possível na Alpha 0.3.0

- Ligar computadores numa rede local, com descoberta, emparelhamento autorizado e reconexão automática.
- Distribuir cálculos de CPU entre máquinas e comparar o desempenho do computador principal com o do grupo em testes de números primos e geração de fractais.
- Acompanhar CPU, RAM e, quando os sensores e contadores estão disponíveis, GPU, VRAM e temperaturas.
- Consultar e selecionar modelos locais do Ollama em cada computador.
- Executar pedidos de IA independentes em paralelo, com seleção de até 16 computadores por lote.
- Criar uma equipa de IA com um coordenador e até cinco agentes selecionados, atribuindo perfis diferentes a cada modelo.
- Controlar a permanência dos modelos na memória e receber alertas de RAM livre insuficiente.
- Utilizar uma API local como base para a futura ligação ao GCdev AI.

## Um pedido, três computadores

A Alpha 0.3.0 introduz um fluxo de colaboração entre modelos:

| Etapa | Trabalho |
| --- | --- |
| 1. Solução inicial | O modelo de IA do coordenador propõe uma solução. |
| 2. Revisão em paralelo | Outros modelos analisam a proposta, procuram problemas ou sugerem testes. |
| 3. Resposta integrada | O coordenador reúne as contribuições e pede ao seu modelo uma resposta final. |

Uma máquina sem placa gráfica dedicada também pode participar em tarefas compatíveis com os seus recursos. Os modelos e o hardware utilizados podem ser diferentes de computador para computador.

## Primeiro marco real: três computadores ligados

A 31 de dezembro de 2026, consegui ligar três computadores ao GCDEV Compute Cluster no meu ambiente de testes, com o grupo a funcionar. É um passo importante: o conceito de coordenar várias máquinas a partir de um ponto central já está a sair da fase de ideia.

O próximo objetivo é aprofundar os testes de desempenho, estabilidade e colaboração entre modelos em hardware real.

## O que ainda não é

O cluster distribui tarefas e coordena modelos independentes; não transforma fisicamente a RAM ou a VRAM de vários computadores numa memória única. Ainda não divide um único modelo de IA entre máquinas nem realiza treino distribuído. O código e os testes sugeridos pelos modelos não são executados automaticamente e devem ser revistos.

## Próximos passos

- Reforçar a estabilidade e a recuperação de tarefas após falhas.
- Melhorar o agendamento e a gestão dos recursos disponíveis.
- Medir o desempenho em diferentes combinações de CPU e GPU.
- Integrar o GCdev AI com o cluster para apoiar projetos de programação.
- Investigar possibilidades de inferência e treino distribuídos a longo prazo.

## Estado do projeto

O GCDEV Compute Cluster encontra-se em **fase Alpha e desenvolvimento ativo**. Esta página é exclusivamente informativa: não constitui um lançamento público do programa, do código-fonte ou dos instaladores.

**Que tarefa darias ao teu segundo PC?** [Acompanha o desenvolvimento no meu perfil do GitHub](https://github.com/gustavocaldeiradev).

— Gustavo Caldeira
