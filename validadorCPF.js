let cpf = 'xxx.xxx.xxx-yy'
let cpfLimpo = cpf.replace(/\D+/g, '') // Elimina todos os caracteres que não sejam números

if (cpfLimpo[0].repeat(11) === cpfLimpo) {
    console.log(`${cpf} é um CPF INVÁLIDO`)
    return
}

let somaCpf1 = 0 // recebe a soma dos 9 primeiros valores do cpf
let peso1 = 10

for (let i = 0; i < 9; i++) { // itera apenas nos 9 primeiros
    somaCpf1 += Number(cpfLimpo[i]) * peso1
    peso1--
}

let digito1 = 11 - (somaCpf1 % 11)
digito1 = digito1 > 9 ? 0 : digito1

let somaCpf2 = 0
let peso2 = 11

for (let i = 0; i < 10; i++) { // itera apenas nos 10 primeiros
    somaCpf2 += Number(cpfLimpo[i]) * peso2
    peso2--
}

let digito2 = 11 - (somaCpf2 % 11)
digito2 = digito2 > 9 ? 0 : digito2

let cpfOficial = cpfLimpo.slice(0, 9) // Recebe apenas os 9 primeiros dígitos
cpfOficial += digito1
cpfOficial += digito2

if (cpfLimpo === cpfOficial) {console.log(`${cpf} é um CPF VÁLIDO`)}
else {console.log(`${cpf} é um CPF INVÁLIDO`)}