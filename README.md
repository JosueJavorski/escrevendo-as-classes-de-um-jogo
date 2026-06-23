# Escrevendo as classes de um Jogo

Este é o projeto **3️⃣ Escrevendo as classes de um Jogo** da DIO.

## Objetivo
Criar uma classe genérica que represente um herói de uma aventura com as propriedades:
- `nome`
- `idade`
- `tipo` (ex: guerreiro, mago, monge, ninja)

E um método `atacar` que exibe a mensagem:
- `"o {tipo} atacou usando {ataque}"`

Aonde o `{ataque}` varia conforme o tipo do herói:
- `mago` -> magia
- `guerreiro` -> espada
- `monge` -> artes marciais
- `ninja` -> shuriken

## Tecnologias Utilizadas
- JavaScript

## Como Executar
1. Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.
2. Clone o repositório ou baixe os arquivos.
3. Navegue até a pasta do projeto no terminal.
4. Execute o comando:
   ```bash
   node index.js
   ```

## Saída Esperada
Ao rodar o script, você deverá ver no terminal:
```text
o guerreiro atacou usando espada
o mago atacou usando magia
o monge atacou usando artes marciais
o ninja atacou usando shuriken
o arqueiro atacou usando um ataque indefinido
```
