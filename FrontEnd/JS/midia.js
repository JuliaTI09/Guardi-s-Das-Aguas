let cidadeAtual = "";
let totalFotos = 0;
let indice = 1;

const modal =
document.getElementById("modal");

const imagem =
document.getElementById("imagemAtual");

const contador =
document.getElementById("contador");

const titulo =
document.getElementById("tituloCidade");


function abrirGaleria(cidade, quantidade){

    cidadeAtual = cidade;

    totalFotos = quantidade;

    indice = 1;

    atualizarImagem();

    titulo.innerText = cidade;

    modal.style.display = "flex";
}


function atualizarImagem(){

    imagem.src =
    `/FrontEnd/IMG/${cidadeAtual}${indice}.png`;

    contador.innerText =
    `Foto ${indice} de ${totalFotos}`;
}


function mudarImagem(direcao){

    indice += direcao;

    if(indice < 1){

        indice = totalFotos;
    }

    if(indice > totalFotos){

        indice = 1;
    }

    atualizarImagem();
}


function fecharGaleria(){

    modal.style.display = "none";
}


modal.addEventListener("click", function(e){

    if(e.target === modal){

        fecharGaleria();
    }
});


document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){

        fecharGaleria();
    }

    if(e.key === "ArrowRight"){

        mudarImagem(1);
    }

    if(e.key === "ArrowLeft"){

        mudarImagem(-1);
    }
});