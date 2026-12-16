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
        document.getElementById("texto-dica").textContent = ""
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
        const pagina = document.getElementById("pagina2")
        pagina.classList.remove("livro-aberto", "dica-exibida")
        delete pagina.dataset.observacao
        const livroElementoHTML = document.getElementById("livro")
        livroElementoHTML.src = "/imagens/livrofechado.jpg"
        const containerDicas = document.getElementById("container-dicas")
        document.getElementById("texto-dica").textContent = ""
        containerDicas.style.display = ""
        document.getElementById("botao-despenser-dicas").style.display = ""
    }
    pegaPrimeiraLetra() {
        return this.id.charAt(0).toUpperCase()
    }
}
