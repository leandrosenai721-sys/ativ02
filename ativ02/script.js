class Produto {

    constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
        this.estaAtivo = true;

        this.preview = document.getElementById("preview");

        this.mostrarDados();

        this.preview.addEventListener("contextmenu", (event) => {
            event.preventDefault();
            this.alternarStatus();
        });
    }

    alternarStatus() {
        this.estaAtivo = !this.estaAtivo;
        this.mostrarDados();
    }

    mostrarDados() {

        document.getElementById("nome").innerText =
            this.nome;

        document.getElementById("preco").innerText =
            "Preço: R$ " + this.preco.toFixed(2);

        const status =
            document.getElementById("status");

        if (this.estaAtivo) {

            status.innerText = "Status: Ativo";

            this.preview.style.border =
                "6px solid green";

        } else {

            status.innerText = "Status: Inativo";

            this.preview.style.border =
                "6px dashed red";
        }
    }
}

const produto =
    new Produto("Notebook Gamer", 4500);