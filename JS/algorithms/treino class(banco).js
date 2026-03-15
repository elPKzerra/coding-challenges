class Banco {
  constructor(nome, codigo) {
    this.nome = nome;
    this.codigo = codigo;
  }

  //lugar em que serão armazenadas as contas
  static contas = new Map();

  //método statico de banco para criar conta sem instancia-la
  static criarConta(titular, saldo) {
    const conta = new Conta(titular, saldo);
    this.contas.set(titular, conta);
  }

  //método statico de banco para transferir entre contas sem instancia-las
  static transferir(nome1, nome2, valor) {
    const c1 = this.contas.get(nome1);
    const c2 = this.contas.get(nome2);
    this.valor = valor;
    if (c1 && c2) {
      c1.sacar(valor);
      c2.depositar(valor);
    }
  }
}

//classe Conta com os métodos que serão utilizados
class Conta {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(valor) {
    this.saldo += valor;
  }

  sacar(valor) {
    this.saldo -= valor;
  }
}
//criando conta sem instanciar com "new Conta()" ou "new Banco()"
Banco.criarConta("Victor", 1000);
Banco.criarConta("Ana", 500);

//testando método de transferir
Banco.transferir("Victor", "Ana", 200);

//logs de resultado
console.log(Banco.contas.get("Victor"));
console.log(Banco.contas.get("Ana"));
console.log(Banco.contas);
