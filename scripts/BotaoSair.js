class BotaoSair {
    constructor (){
        this.html = document.getElementById("sair-salvar")
        this.gerenciadorDeSave = new GerenciadorDeSave()
        this.html.addEventListener("click",() => this.salvaESai())
    }
    salvaESai() {
        alert("Ao sair, sua pontuação atual será salva e, ao retornar ao jogo, você poderá continuar de onde parou.")
        const dadosSalvosJson = this.gerenciadorDeSave.atualizaDadosDoSave()
        window.localStorage.setItem("dadosSalvos", dadosSalvosJson)
        window.location.assign("./index.html")
    }
    pegaDadosSalvos() {
        const dadosSalvosJson=(!!window.localStorage.getItem("dadosSalvos"))?window.localStorage.getItem("dadosSalvos"):0
        const dadosSalvos = JSON.parse(dadosSalvosJson)
        if(!dadosSalvos) {
            return this.pegaDadosZerados()
        }
        return dadosSalvos
    }
    escondeBotao() {
        this.html.style.display="none"
    }
    mostraBotao() {
        this.html.style.display="block"
    }
    pegaDadosZerados() {
        return{
            pontuacao:0,
            tempoGasto: "00:00",
            numerosAleatoriosJaSorteados: []
        }
    }
}
