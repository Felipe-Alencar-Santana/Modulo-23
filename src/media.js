const alunos = ['João', 'Maria', 'Pedro', 'Ana'];

const alunos2 = alunos.map(function(itemAtual) {
    itemAtual = {
        nome: itemAtual,
        bimestre1: Math.floor(Math.random() * 10),
        bimestre2: Math.floor(Math.random() * 10),
        bimestre3: Math.floor(Math.random() * 10),
        bimestre4: Math.floor(Math.random() * 10),
        curso: 'Desenvolvimento Web',
    }
    return itemAtual;
});

function validarNota(nota) {
    if (nota < 0) return 0;
    if (nota > 10) return 10;
    return nota;
}

const alunosComMedia = alunos2.map(function(aluno) {
    const b1 = validarNota(aluno.bimestre1);
    const b2 = validarNota(aluno.bimestre2);
    const b3 = validarNota(aluno.bimestre3);
    const b4 = validarNota(aluno.bimestre4);
    const media = (b1 + b2 + b3 + b4) / 4;
    const status = media > 6 ? 'Aprovado' : 'Reprovado';
    const mensagem = `Aluno(a): ${aluno.nome} do curso ${aluno.curso} teve a nota de ${b1} no primeiro bimestre, teve a nota de ${b2} no segundo bimestre, teve a nota de ${b3} no terceiro bimestre, teve a nota de ${b4} no quarto bimestre e por isso sua média é ${media.toFixed(2)}, então o aluno esta ${status}.`;

    console.log(mensagem);
});