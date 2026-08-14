// Contador estático simples para gerar IDs das Ordens de Serviço
let osCounter = 1000;

// Classe OrdemServico (Programação Orientada a Objetos)
class OrdemServico {
    constructor(cliente, equipamento, valorBruto, aVista) {
        this.id = `OS-${++osCounter}`;
        this.cliente = cliente;
        this.equipamento = equipamento;
        this.valorBruto = Number(valorBruto);
        this.aVista = aVista;
        this.data = new Date().toLocaleDateString('pt-BR');
    }

    // Lógica interna para calcular o valor final com desconto de 10% se for à vista
    calcularValorFinal() {
        if (this.aVista) {
            return this.valorBruto * 0.90; // 10% de desconto
        }
        return this.valorBruto;
    }

    // Método responsável por gerar o componente visual (HTML) da OS
    gerarCardHTML() {
        const valorFinal = this.calcularValorFinal();
        const temDesconto = this.aVista;

        return `
            <div class="os-card">
                <div class="os-header">
                    <span class="os-id">#${this.id}</span>
                    <span class="os-date">${this.data}</span>
                </div>
                <div class="info-row">
                    <span>Cliente:</span> ${this.cliente}
                </div>
                <div class="info-row">
                    <span>Equipamento:</span> ${this.equipamento}
                </div>
                <div class="values-box">
                    <div class="info-row" style="font-size: 0.8rem; text-decoration: ${temDesconto ? 'line-through' : 'none'};">
                        Valor Bruto: R$ ${this.valorBruto.toFixed(2)}
                    </div>
                    <div class="final-price">
                        R$ ${valorFinal.toFixed(2)}
                    </div>
                    ${temDesconto ? '<div class="discount-tag">✓ 10% de desconto aplicado (À vista)</div>' : ''}
                </div>
            </div>
        `;
    }
}

// Eventos e Manipulação da Interface (DOM)
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('osForm');
    const cardsContainer = document.getElementById('cardsContainer');
    const listaOrdens = [];

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Captura dos dados do formulário
        const cliente = document.getElementById('cliente').value;
        const equipamento = document.getElementById('equipamento').value;
        const valor = document.getElementById('valor').value;
        const aVista = document.getElementById('aVista').checked;

        // Instanciando o objeto da classe OrdemServico
        const novaOS = new OrdemServico(cliente, equipamento, valor, aVista);

        // Guardando na lista de ordens
        listaOrdens.push(novaOS);

        // Inserindo o card HTML na tela
        cardsContainer.insertAdjacentHTML('afterbegin', novaOS.gerarCardHTML());

        // Limpando o formulário para a próxima digitação
        form.reset();
    });
});