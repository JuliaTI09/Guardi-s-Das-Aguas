// ==========================================
// MOTOR LÓGICO DE LOGIN (SEGURANÇA E SESSÃO)
// ==========================================

const formEntrar = document.querySelector('form');

formEntrar?.addEventListener('submit', async (event) => {
    // 1. Trava a página imediatamente para não recarregar
    event.preventDefault();

    const email = document.getElementById('login').value.trim();
    const senha = document.getElementById('senha').value;

    try {
        // 2. Dispara a requisição para o seu Servidor
        const resposta = await fetch('http://127.0.0.1:3000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, senha })
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            // 3. SE SUCESSO: Salva o passaporte (Token) e limpa o modo anônimo
            localStorage.setItem('guardias_token', dados.token);
            localStorage.removeItem('guardiao_is_anonimo');
            
            alert("Acesso autorizado. Seja bem-vindo(a)!");
            
            // 4. Redireciona para a central interna
            window.location.href = '/FrontEnd/HTML/inicial.html';
        } else {
            // Se o login for inválido ou o e-mail não existir
            alert("Acesso negado: " + (dados.erro || "Credenciais inválidas."));
        }

    } catch (erro) {
        console.error('Falha de conexão com a API:', erro);
        alert("Erro Crítico: O backend não respondeu. Verifique se o servidor está rodando.");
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