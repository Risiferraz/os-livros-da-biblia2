export class LivroDaBiblia {
    constructor(testamento, id, src, respostaSRC) {
        this.testamento = testamento
        this.id = id
        this.src = src
        this.respostaSRC = respostaSRC
        this.isHabilitado = true
    }
    mostraLivro() {
        const livroElementoHTML = document.getElementById("livro")
        document.getElementById("nome-livro").textContent = this.id
        // Força o recarregamento da imagem, mesmo se for o mesmo src
        livroElementoHTML.src = '';
        setTimeout(() => {
            livroElementoHTML.src = this.src + '?t=' + Date.now();
        }, 10);
        document.getElementById("container-dicas").textContent = ""
    }
    isRespostaCerta(resposta) {
        return this.id == resposta
    }
    isVelhoTestamento() {
        return this.testamento == "at"
    }
    isNovoTestamento() {
        return this.testamento == "nt"
    }
    fechaABiblia() {
        document.getElementById("obs2").style.display = ""
        const livroElementoHTML = document.getElementById("livro")
        livroElementoHTML.src = "/imagens/livrofechado.jpg"
        const containerDicas = document.getElementById("container-dicas")
        containerDicas.textContent = ""
        containerDicas.style.display = ""
        document.getElementById("botao-despenser-dicas").style.display = ""
    }
    pegaPrimeiraLetra() {
        return this.id.charAt(0).toUpperCase()
    }
}
