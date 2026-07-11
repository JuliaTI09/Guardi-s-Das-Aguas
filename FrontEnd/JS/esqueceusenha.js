document.addEventListener("DOMContentLoaded", () => {

    const formRecuperar = document.getElementById("form-recuperar");
    const areaRecuperacao = document.getElementById("area-recuperacao");
    const mensagemSucesso = document.getElementById("mensagem-sucesso");
    const btnEnviar = document.getElementById("btn-enviar-link");

    if (formRecuperar) {

        formRecuperar.addEventListener("submit", async (e) => {
            e.preventDefault();

            const email = document.getElementById("email-recuperacao").value;

            if (email.trim() === "") {

                alert("Por favor, insira um e-mail válido.");
                return;

            }

            btnEnviar.textContent = "Processando...";
            btnEnviar.style.opacity = "0.7";
            btnEnviar.style.cursor = "not-allowed";
            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regexEmail.test(email)) {

                alert("Por favor, insira um endereço de e-mail válido.");
                return;

            }

            btnEnviar.disabled = true;

            try {
              
                const resposta = await fetch('http://127.0.0.1:3000/api/recuperar-senha', {

                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email })

                });

       
                if (!resposta.ok) {

                    const erroData = await resposta.json();
                    throw new Error(erroData.erro || "Falha no servidor");

                }

                areaRecuperacao.classList.add("ocultar-form");
                mensagemSucesso.style.display = "block";
                await simularBackend();

                areaRecuperacao.classList.add("ocultar-form");
                mensagemSucesso.style.display = "block";

            } catch (erro) {
                
                console.error(erro);
                alert("Ocorreu um erro ao processar sua solicitação. Tente novamente mais tarde.");

                btnEnviar.textContent = "Enviar link de recuperação";
                btnEnviar.style.opacity = "1";
                btnEnviar.style.cursor = "pointer";
                btnEnviar.disabled = false;

            }

        });

    }

});

function simularBackend() {

    return new Promise(resolve => {

        setTimeout(() => {
            resolve({ status: 200, mensagem: "Sucesso" });
        }, 1500);
        
    });

}