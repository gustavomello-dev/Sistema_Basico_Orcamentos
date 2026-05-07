import { CriarTabela } from "./tabela.js";

const largura = document.querySelector("#largura");
const comprimento = document.querySelector("#comprimento");
const tipo = document.querySelector("#tipo");
const resultado = document.querySelector("#resultado");
const orcamento = document.querySelector("#orcamento");
const porcentagem = document.querySelector("#porcentagem");
const bordado = document.querySelector("#bordado");
const Doisbordado = document.querySelector("#bordado2");
const Tresbordado = document.querySelector("#bordado3");
const Quatrobordado = document.querySelector("#bordado4");

function calcularAltaDefinicao(
    largura,
    comprimento,
    bordado2,
    bordado3,
    bordado4,
    porcentagem,
) {
    const tabela = {
        12: 128,
        15: 104,
        18: 88,
        20: 80,
        25: 64,
        28: 56,
        33: 48,
        40: 40,
        50: 32,
        66: 24,
    };

    let baseCalculo = tabela[largura] || 0;

    let calcularUnidade =
        ((comprimento * 2 + bordado2 + bordado3 + bordado4 - 5) *
            5.6 *
            0.0099) /
        baseCalculo;

    let unidade300m = calcularUnidade * 1.9;
    let unidade500m = calcularUnidade * 1.6;

    return {
        calcularUnidade,
        unidade300m,
        unidade500m,
    };
}

function calcularTafeta(
    largura,
    comprimento,
    bordado,
    bordado2,
    bordado3,
    bordado4,
    porcentagem,
) {
    const tabela = {
        12: 128,
        15: 104,
        18: 88,
        20: 80,
        25: 64,
        28: 56,
        33: 48,
        40: 40,
        50: 32,
        66: 24,
    };

    let baseCalculo = tabela[largura] || 0;

    let calcularUnidade =
        ((comprimento +
            bordado +
            bordado2 +
            bordado3 +
            bordado4) * 2.8 * 0.0099) /
        baseCalculo;

    let unidade300m = calcularUnidade * 1.9;
    let unidade500m = calcularUnidade * 1.6;

    return {
        calcularUnidade,
        unidade300m,
        unidade500m,
    };
}

function milheiro(unidade300m, unidade500m, unidade1000, unidade2500) {
    const milheiro300 = unidade300m * 1000;
    const milheiro500 = unidade500m * 1000;
    const milheiro1000 = unidade1000 * 1000;
    const milheiro2500 = unidade2500 * 1000;

    return {
        milheiro300,
        milheiro500,
        milheiro1000,
        milheiro2500,
    };
}

function fornecedor(milheiro300, milheiro500, milheiro1000,milheiro2500, comprimento){

    const quantiade = {
        300:300/comprimento,
        500:500/comprimento,
        1000:1000/comprimento,
        2500:2500/comprimento
    }

    return {
        valor300: (quantiade[300] + quantiade[300] * 0.2) * milheiro300,
        valor500: (quantiade[500] + quantiade[500] * 0.2) * milheiro500,
        valor1000: (quantiade[1000] + quantiade[1000] * 0.2) * milheiro1000,
        valor2500: (quantiade[2500] + quantiade[2500] * 0.2) * milheiro2500,
    };

}

function valor_a_pagar(valorfornecedor300, valorfornecedor500,valorfornecedor1000, valorfornecedor2500, porcentagem){

    const valor = {
        300: valorfornecedor300+(valorfornecedor300*porcentagem),
        500: valorfornecedor500+(valorfornecedor500*porcentagem),
        1000: valorfornecedor1000+(valorfornecedor1000*porcentagem),
        2500: valorfornecedor2500+(valorfornecedor2500*porcentagem),
    };

    return {
        valor300: valor[300],
        valor500: valor[500],
        valor1000: valor[1000],
        valor2500: valor[2500],
    };

}

orcamento.addEventListener("click", (e) => {
    e.preventDefault();

    // pegar valores
    const l = Number(largura.value);
    const c = Number(comprimento.value);
    const b1 = Number(bordado.value);
    const b2 = Number(Doisbordado.value);
    const b3 = Number(Tresbordado.value);
    const b4 = Number(Quatrobordado.value);
    const p = Number(porcentagem.value) / 100;

    // escolher tipo
    let resultadoCalc;

    if (tipo.value === "altaDefinicao") {
        const calc = calcularAltaDefinicao(l, c, b2, b3, b4, p);

        const mil = milheiro(
            calc.unidade300m,
            calc.unidade500m,
            calc.calcularUnidade,
            calc.calcularUnidade,
        );

        const forn = fornecedor(
            mil.milheiro300,
            mil.milheiro500,
            mil.milheiro1000,
            mil.milheiro2500,
            c,
        );

        const final = valor_a_pagar(
            forn.valor300,
            forn.valor500,
            forn.valor1000,
            forn.valor2500,
            p,
        );

        const valores = [
            final.valor300,
            final.valor500,
            final.valor1000,
            final.valor2500,
        ];
        const quantidades = [300 / c, 500 / c, 1000 / c, 2500 / c];

        resultado.innerHTML = `
        <h2>Alta Definição</h2>
        ${CriarTabela(l, c, valores, quantidades)}
    `;
    } else if (tipo.value === "tafeta") {
        const calc = calcularTafeta(l, c, b1, b2, b3, b4, p);

        const mil = milheiro(
            calc.unidade300m,
            calc.unidade500m,
            calc.calcularUnidade,
            calc.calcularUnidade,
        );

        const forn = fornecedor(
            mil.milheiro300,
            mil.milheiro500,
            mil.milheiro1000,
            mil.milheiro2500,
            c,
        );

        const final = valor_a_pagar(
            forn.valor300,
            forn.valor500,
            forn.valor1000,
            forn.valor2500,
            p,
        );

        const valores = [
            final.valor300,
            final.valor500,
            final.valor1000,
            final.valor2500,
        ];
        const quantidades = [300 / c, 500 / c, 1000 / c, 2500 / c];

        resultado.innerHTML = `
        <h2>Tafetá</h2>
        ${CriarTabela(l, c, valores, quantidades)}
    `;
    } else if (tipo.value === "ambos") {
        // 🔵 Alta Definição
        const alta = calcularAltaDefinicao(l, c, b2, b3, b4, p);

        const milAlta = milheiro(
            alta.unidade300m,
            alta.unidade500m,
            alta.calcularUnidade,
            alta.calcularUnidade,
        );

        const fornAlta = fornecedor(
            milAlta.milheiro300,
            milAlta.milheiro500,
            milAlta.milheiro1000,
            milAlta.milheiro2500,
            c,
        );

        const finalAlta = valor_a_pagar(
            fornAlta.valor300,
            fornAlta.valor500,
            fornAlta.valor1000,
            fornAlta.valor2500,
            p,
        );

        const valoresAlta = [
            finalAlta.valor300,
            finalAlta.valor500,
            finalAlta.valor1000,
            finalAlta.valor2500,
        ];

        // 🟡 Tafetá
        const tafeta = calcularTafeta(l, c, b1, b2, b3, b4, p);

        const milTafeta = milheiro(
            tafeta.unidade300m,
            tafeta.unidade500m,
            tafeta.calcularUnidade,
            tafeta.calcularUnidade,
        );

        const fornTafeta = fornecedor(
            milTafeta.milheiro300,
            milTafeta.milheiro500,
            milTafeta.milheiro1000,
            milTafeta.milheiro2500,
            c,
        );

        const finalTafeta = valor_a_pagar(
            fornTafeta.valor300,
            fornTafeta.valor500,
            fornTafeta.valor1000,
            fornTafeta.valor2500,
            p,
        );

        const valoresTafeta = [
            finalTafeta.valor300,
            finalTafeta.valor500,
            finalTafeta.valor1000,
            finalTafeta.valor2500,
        ];

        const quantidades = [300 / c, 500 / c, 1000 / c, 2500 / c];

        resultado.innerHTML = `
        <h2>Alta Definição</h2>
        ${CriarTabela(l, c, valoresAlta, quantidades)}

        <br><br>

        <h2>Tafetá</h2>
        ${CriarTabela(l, c, valoresTafeta, quantidades)}
    `;
    }
});

const btnJPG = document.querySelector("#baixarJPG");

btnJPG.addEventListener("click", async () => {
    const elemento = document.querySelector("#resultado");

    const canvas = await html2canvas(elemento);
    const img = canvas.toDataURL("image/jpeg");

    const link = document.createElement("a");
    link.href = img;
    link.download = "orcamento.jpg";
    link.click();
});

const btnPDF = document.querySelector("#baixarPDF");

btnPDF.addEventListener("click", async () => {
    const elemento = document.querySelector("#resultado");

    const canvas = await html2canvas(elemento);
    const img = canvas.toDataURL("image/png");

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();

    const larguraPDF = 210; // A4
    const alturaPDF = (canvas.height * larguraPDF) / canvas.width;

    pdf.addImage(img, "PNG", 0, 0, larguraPDF, alturaPDF);
    pdf.save("orcamento.pdf");
});
