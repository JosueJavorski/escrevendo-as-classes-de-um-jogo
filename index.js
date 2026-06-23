class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque = "";
    
    // Convertendo o tipo para minúsculas para garantir que a comparação funcione
    // independentemente de como foi digitado (ex: "Mago", "mago", "MAGO")
    switch (this.tipo.toLowerCase()) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque indefinido";
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

// Criando instâncias da classe Heroi para testar diferentes tipos
const heroi1 = new Heroi("Arthur", 30, "guerreiro");
const heroi2 = new Heroi("Merlin", 150, "mago");
const heroi3 = new Heroi("Lee", 25, "monge");
const heroi4 = new Heroi("Hanzo", 28, "ninja");
const heroi5 = new Heroi("Desconhecido", 40, "arqueiro");

// Chamando o método atacar para cada herói
heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();
heroi5.atacar();
