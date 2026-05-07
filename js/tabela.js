export function CriarTabela(largura, comprimento, valor, quantidade) {


    return `
    <table border="1">
                    <tr style="background-color: #f4b400">
                        <th>TAMANHO</th>
                        <th>TAMANHO</th>
                        <th>TAMANHO</th>
                        <th>TAMANHO</th>
                    </tr>

                    <tr id="tableTamanho"  style="background-color: #f4b400">
                        <td>${largura}x${comprimento}</td>
                        <td>${largura}x${comprimento}</td>
                        <td>${largura}x${comprimento}</td>
                        <td>${largura}x${comprimento}</td>
                    </tr>

                    <tr style="background-color: #000; color: #fff">
                        <td>VALOR A PAGAR 300m</td>
                        <td>VALOR A PAGAR 500m</td>
                        <td>VALOR A PAGAR 1000m</td>
                        <td>VALOR A PAGAR 2500m</td>
                    </tr>

                    <tr id="tableValor" style="background-color: #000; color: #fff">
                        ${valor.map((item) => {
                            return `
                            <td> ${item.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
                            `;
                        }).join('')}
                    </tr>

                    <tr id="tableQtd" style="background-color: red; color: #000">
                        <td>QUANTIDADE DE ETIQUETAS</td>
                        <td>QUANTIDADE DE ETIQUETAS</td>
                        <td>QUANTIDADE DE ETIQUETAS</td>
                        <td>QUANTIDADE DE ETIQUETAS</td>
                    </tr>

                    <tr id="tableUnidade" style="background-color: red">
                        ${quantidade.map((item) => {
                            return`
                            <td>${item.toFixed(3)} UN</td>
                            `
                        }).join('')}
                    </tr>
                </table>
    
    
    `;
}
