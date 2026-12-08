// listaDeLivros removida daqui, está apenas em index.js
class GerenciadorDosLivros {
    constructor(botaoSalvarSair){
        this.isHabilitado = true
        this.botaoSalvarSair = botaoSalvarSair
    }
    habilitaLivroSorteado() {
        this.isHabilitado = true
        this.botaoSalvarSair.mostraBotao()
    }
    bloqueiaLivroSorteado() {
        this.isHabilitado = false
        this.botaoSalvarSair.escondeBotao()
    }
    verificaSeEstaHabilitado() {
        return this.isHabilitado
    }
}

