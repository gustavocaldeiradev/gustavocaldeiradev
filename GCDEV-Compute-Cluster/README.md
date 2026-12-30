![GCDEV Compute Cluster — um coordenador ligado a três PCs na rede local](./cluster.svg)

# Vários PCs. Um só painel.

**Em desenvolvimento para Windows** · [Acompanhar o projeto no GitHub](https://github.com/gustavocaldeiradev)

O teu PC está ocupado a analisar código. O da sala está livre. E se pudesses pôr o segundo a trabalhar sem sair da secretária?

Estou a desenvolver o **GCDEV Compute Cluster** para repartir tarefas entre computadores ligados à mesma rede local. Um *cluster* é um grupo de máquinas que trabalham em conjunto. A ideia é que possas escolher o trabalho, acompanhar cada computador e consultar os resultados num único painel.

## Um pedido, três computadores

Imagina que pedes ao GCdev AI para investigar uma falha numa aplicação. Eis como poderá funcionar a integração que estou a planear.

| Computador | Trabalho em paralelo | O que devolve ao painel |
| --- | --- | --- |
| PC principal | Um modelo de IA revê o código alterado | Funções que podem ter causado a falha |
| PC da sala | Outro modelo analisa os registos de erros | A sequência de eventos antes da falha |
| PC antigo | O processador executa os testes do projeto | Testes que reproduzem o problema |

Assim, enquanto um modelo lê o código, os outros computadores já podem procurar pistas. Até uma máquina sem placa gráfica dedicada pode ajudar.

## Como quero que funcione

1. **Ligar os PCs.** Um pequeno programa em cada computador comunica ao coordenador que está disponível.
2. **Distribuir o trabalho.** O coordenador encaminha cada tarefa para uma máquina com os recursos necessários.
3. **Acompanhar os resultados.** O painel mostra o que está em espera, o que está a correr e o que já terminou.

> **Duas gráficas de 8 GB dão 16 GB para um único modelo?**
>
> Cada gráfica mantém os seus 8 GB de memória. A vantagem deste desenho é poder executar dois trabalhos independentes ao mesmo tempo, desde que cada um caiba na respetiva máquina.

## O que vem a seguir

O primeiro objetivo é tornar fiável a comunicação entre os PCs e acompanhar as tarefas do início ao fim. Depois, quero integrar o **GCdev AI** e testar como diferentes modelos locais podem colaborar no mesmo projeto.

**Que tarefa darias ao teu segundo PC?** [Segue o desenvolvimento no meu perfil](https://github.com/gustavocaldeiradev) para acompanhar as próximas experiências.

— Gustavo Caldeira
