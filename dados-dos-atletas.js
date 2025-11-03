class Atleta{
  constructor(dados){
    this.nome = dados.nome
    this.idade = dados.idade
    this.peso = dados.peso
    this.altura = dados.altura
    this.notas = dados.notas
  }
  calculaCategoria(){
    let idade = this.idade
    
    if(idade <9){
      return `categoria invalida`
    }
    else if(idade>=9 && idade <=11){
    return `Infantil`
    }
    else if(idade>=12 && idade <=13){
    return `Juvenil`
    }
    else if(idade>=14 && idade <=15){
    return `Intermedário`
    }
    else if(idade>=16 && idade <=30){
    return `Adulto`
    }
    else {
    return `Demais idade`
    }
  }


calculaIMC(){
  return this.peso / (this.altura * this.altura)
}

calculaMediaValida(){
      const notaTotal = this.notas.reduce(function(acumulador, atual){
      return acumulador + atual
      },0)
      
  const media = notaTotal /this.notas.length;
  return media;
}


obtemNomeAtleta(){
  return this.nome
}
obtemIdadeAtleta(){
  return this.idade

}
obtemPesoAtleta(){
  return this.peso

}
obtemNotasAtleta(){
  return this.notas
  
}
obtemCategoria(){
  return this.calculaCategoria()

}
obtemIMC(){
  return this.calculaIMC()

}
obtemMediaValida(){
  return this.calculaMediaValida()

}
}

 let atleta = new Atleta({
    nome: "Cesar Abascal",
    idade: 30,
    peso: 80,
    altura: 1.70,
    notas: [10, 9.34, 8.42, 10, 7.88]
});
 let atleta2 = new Atleta({
    nome: "tharsio Lima",
    idade: 27,
    peso: 74,
    altura: 1.71,
    notas: [10, 9.34, 8.42, 10, 7.88]
});

console.log(`Atleta: ${atleta.obtemNomeAtleta()}`);
console.log(`Idade: ${atleta.obtemIdadeAtleta()}`);
console.log(`Categoria: ${atleta.obtemCategoria()}`);
console.log(`IMC: ${atleta.obtemIMC().toFixed(2)}`);
console.log(`Média das Notas Válidas: ${atleta.obtemMediaValida().toFixed(2)}`);
console.log(`-----------------------------------------------`)
console.log('\n--- Atleta 2: Tharsio Lima ---');
console.log(`Nome: ${atleta2.obtemNomeAtleta()}`);
console.log(`Idade: ${atleta2.obtemIdadeAtleta()}`);
console.log(`Categoria: ${atleta2.obtemCategoria()}`);
console.log(`IMC: ${atleta2.obtemIMC().toFixed(2)}`);
console.log(`Média das Notas Válidas: ${atleta2.obtemMediaValida().toFixed(2)}`);