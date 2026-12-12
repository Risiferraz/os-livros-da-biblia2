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
    criaImagemResposta() {
        return `<img class="draggable" draggable="false" id="${this.id}" src="${this.respostaSRC}">`
    }
    mostraEscolhaDeTestamento() {
        document.getElementById("pagina2").classList.add("nome-acertado")
    }

    mostraRespostaCorreta() {
        this.mostraEscolhaDeTestamento()
        const imagem = this.criaImagemResposta()
        document.getElementById('despenser-livros').innerHTML = imagem//gerando um html no javascript dentro do despenser-livros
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
    isDoTestamento(testamento) {
        if (testamento == "img-cx-nt") testamento="nt"
        if (testamento == "img-cx-at") testamento="at"
        return this.testamento == testamento
    }
    fechaABiblia() {
        document.getElementById("pagina2").classList.remove("livro-aberto", "nome-acertado")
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
