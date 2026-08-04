let alunos = ["Victória", "Yuri", "Evellyn", "Julia", "Brenda"]

console.log(alunos[2]);

alunos[3] = "Fernanda"

console.log(alunos[3])

let frutas = [
    "Maçã" ,
    "Banana" ,
    "Uva verde" ,
    "Melancia"
];

console.log("Quantidade de frutas", frutas.length)

for(let i=0; i< frutas.length; i++){
    console.log(frutas[i]) //[ 'Maçã', 'Banana', 'Uva verde', 'Melancia' ]
}

console.log(frutas)
frutas.push("Kiwi"); //Adiciona ao final
console.log(frutas)  //[ 'Maçã', 'Banana', 'Uva verde', 'Melancia' ]

frutas.pop() //Remove o ultimo
console.log(frutas) //[ 'Maçã', 'Banana', 'Uva verde', 'Melancia' ]

frutas.unshift("Morango"); //Adiciona ao inicio
console.log(frutas) //[ 'Maçã', 'Banana', 'Uva verde', 'Melancia' ]

