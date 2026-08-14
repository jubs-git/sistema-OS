class OrdemServico{

    constructor(cliente, equipamento, valorBruto){
        this.cliente = cliente;
        this.equipamento = equipamento;
        this.valorBruto = Number(valorBruto);

    }

    calcularDesconto(){
        return this.valorBruto*0,10
    }

    gerarCard(){
        const ValorcomDesconto = this.calcularDesconto();
        return `
        <div class = "card">
            <h3>Equipamento:${this.equipamento}</h3>
            <p> <strong>Cliente</strong>${this.cliente}</p>
            <p>Valor Bruto:R$ ${this.valorBruto.toFixed(2)}
            <p> class = "valor-final">Total à Vista (10% OFF):R$ 
            ${ValorcomDesconto.toFixed(2)}</p>
        </div>
        `;
    }
}

//função fora da classe

function registrarOS(){
    // Pegar os valores do Input

    const nomeCliente = document.getElementById('cliente').value;
    const nomeEqui = document.getElementById('equipamento').value;
    const preco = document.getElementById('valor').value;

    if(nomecli ===""||nomeEqui ===""||preco ===""){
        alert("Por favor, preencha todos os campos!!")
        return;
    }

    //instanciar

    const novaOrdem = newOrdemServico(nomecli,nomeEqui,preco);
    const painel = document.getElementById('painelOrdens');

    painel.innerHTML += novaOrdem.gerarCard();

    document.getElementById('cliente').value = "";
    document.getElementById('equipamento').value = "";
    document.getElementById('valor').value = "";
}