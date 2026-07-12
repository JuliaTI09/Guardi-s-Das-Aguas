// ==========================================
// MOTOR DE REGISTRO INTEGRADO (MÍDIA + TEXTO)
// ==========================================

const formCadastro = document.querySelector('form');
const inputFoto = document.getElementById('importFoto');

// Variável de escopo global do arquivo para armazenar a string da imagem
let fotoBase64 = null;

// 1. Ouvinte de Evento para Captura Óptica da Foto
inputFoto?.addEventListener('change', (event) => {
    const arquivo = event.target.files[0];
    if (arquivo) {
        const leitor = new FileReader();
        leitor.onload = (ev) => {
            fotoBase64 = ev.target.result; // Armazena o texto binário da imagem
        };
        leitor.readAsDataURL(arquivo);
    }
});

formCadastro?.addEventListener('submit', async (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('login').value.trim();
    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmarSenha').value;

    if (senha !== confirmarSenha) {
        alert("Falha lógica: As senhas digitadas não coincidem. Verifique a digitação.");
        return;
    }

    try {
        const resposta = await fetch('http://127.0.0.1:3000/api/registro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            // Se houver foto, ela vai junto no pacote, expandindo o modelo de dados
            body: JSON.stringify({ nome, email, senha, foto: fotoBase64 }) 
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            alert(dados.mensagem);
            
            // Correção da rota: Envia para o login para evitar o bloqueio do auth-guard
            window.location.href = '/FrontEnd/HTML/entrar.html'; 
        } else {
            alert("Operação negada: " + dados.erro);
        }

    } catch (erro) {
        console.error('Falha de conexão com a API:', erro);
        alert("Erro Crítico: O servidor não respondeu. Verifique se o backend está ativo.");
    }
});
document.querySelectorAll('.olho-senha').forEach((icone) => {

    icone.addEventListener('click', () => {

        const input = icone.previousElementSibling;
        const estaVisivel = input.type === 'text';

        input.type = estaVisivel ? 'password' : 'text';
        icone.classList.toggle('fa-eye-slash', estaVisivel);
        icone.classList.toggle('fa-eye', !estaVisivel);

    });

});