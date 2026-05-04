let userName = "jogador 1";
let vitorias = calculoVitorias(100,50);
function calculoVitorias (vitorias, derrotas){
     calculoVitorias = vitorias - derrotas
     return calculoVitorias
}
    if (vitorias < 10){
        console.log("Ferro");

    }else if (vitorias >= 11 && vitorias <= 20 ){
        console.log(userName + " Esta na patente: Ferro");
        console.log("O heroi tem o saldo de " + vitorias + " e esta na patente ferro");


    }else if (vitorias >= 21 && vitorias <= 50 ){
        console.log(userName + " Esta na patente: Bronze");
        console.log("O heroi tem o saldo de " + vitorias + " e esta na patente bronze");

    }else if (vitorias >= 51 && vitorias <= 80){
        console.log(userName + " Esta na patente: Ouro");
        console.log("O heroi tem o saldo de " + vitorias + " e esta na patente ouro");


    }else if (vitorias >= 81 && vitorias <= 90){
        console.log(userName + " Esta na patente: Diamante");
        console.log("O heroi tem o saldo de " + vitorias + " e esta na patente diamante")

    }else if (vitorias >= 91 && vitorias <= 100){
        console.log(userName + " Esta na patente: Lendario");
        console.log("O heroi tem o saldo de " + vitorias + " e esta na patente lendario");

    }else if (vitorias >= 101){
        console.log(userName + " Esta na patente: Imortal");
        console.log("O heroi tem o saldo de " + vitorias + " e esta na patente imortal");

    }