// ==========================================
// 1. SISTEMA DE MEMÓRIA (LOCALSTORAGE)
// ==========================================

const salvarDados = (chave, valor) => localStorage.setItem(chave, valor);
const buscarDados = (chave, valorPadrao) => localStorage.getItem(chave) || valorPadrao;

// ==========================================
// 2. ESTADO GLOBAL DA APLICAÇÃO
// ==========================================

let isAnonimo = buscarDados('guardiao_is_anonimo', 'false') === 'true';

const elementos = {
    modal:          document.getElementById('modal-perfil'),
    fechar:         document.getElementById('fechar-perfil'),
    btnAbrirPC:     document.getElementById('btn-abrir-perfil-header'),
    btnAbrirMobile: document.getElementById('btn-abrir-perfil'),
    nome:           document.getElementById('input-nome'),
    bio:            document.getElementById('input-bio'),
    btnEditar:      document.getElementById('btn-editar-perfil'),
    btnSalvar:      document.getElementById('btn-salvar-perfil'),
    btnMudarFoto:   document.getElementById('btn-mudar-foto'),
    inputArquivo:   document.getElementById('input-arquivo-foto'),
    btnAlternarModo: document.querySelector('.btn-opcao.anonimo'),
    btnTrocarConta: document.querySelector('.btn-opcao.trocar-conta'),
    btnSair:        document.querySelector('.btn-opcao.sair'),
    todasAsFotos: [
        document.getElementById('foto-atual'),
        document.querySelector('.foto-perfil-menu'),
        document.querySelector('.foto-perfil-header')
    ]
};

// ==========================================
// 3. GESTÃO DE IMAGENS
// ==========================================

function atualizarImagensSite(src) {
    elementos.todasAsFotos.forEach(img => {
        if (img) img.src = src;
    });
}

// Upload de arquivo real + salvar na memória
if (elementos.inputArquivo) {
    elementos.inputArquivo.addEventListener('change', function (e) {
        const arquivo = e.target.files[0];
        if (arquivo) {
            const leitor = new FileReader();
            leitor.onload = (ev) => {
                const imgBase64 = ev.target.result;
                atualizarImagensSite(imgBase64);
                salvarDados('guardiao_foto', imgBase64);
            };
            leitor.readAsDataURL(arquivo);
        }
    });
}

// Função de mudar foto (unindo Prompt e Upload)
if (elementos.btnMudarFoto) {
    elementos.btnMudarFoto.addEventListener('click', () => {
        const opcao = confirm("Deseja carregar um arquivo do dispositivo?\n(Clique em 'Cancelar' para inserir uma URL)");
        if (opcao) {
            elementos.inputArquivo.click();
        } else {
            const novaFoto = prompt("Insira o link (URL) da sua nova foto:");
            if (novaFoto) {
                atualizarImagensSite(novaFoto);
                salvarDados('guardiao_foto', novaFoto);
            }
        }
    });
}

// ==========================================
// 4. LÓGICA DE IDENTIDADE (BLINDADA CONTRA NULOS)
// ==========================================

async function renderizarPerfil() {
    if (isAnonimo) {
        // As condicionais 'if (elementos.nome)' impedem o colapso
        if (elementos.nome) elementos.nome.value = "Visitante Anônimo";
        if (elementos.bio) elementos.bio.value  = "Navegando de forma anônima. Interações não serão salvas.";
        atualizarImagensSite("/FrontEnd/IMG/usuarioAnonimo.png");
        
        elementos.btnEditar?.classList.add('hidden');
        elementos.btnMudarFoto?.classList.add('hidden');
        if (elementos.btnAlternarModo) elementos.btnAlternarModo.textContent = "Sair do Modo Anônimo";
        travarEdicao();
        return; 
    } 
    
    const token = localStorage.getItem('guardias_token');
    if (!token) return; 

    try {
        const resposta = await fetch('http://127.0.0.1:3000/api/perfil', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            }
        });

        if (resposta.ok) {
            const dadosDoBanco = await resposta.json();
            
            // Segurança aplicada: Só injeta os dados se as caixas de texto existirem na página atual
            if (elementos.nome) elementos.nome.value = dadosDoBanco.nome || "Guardião Logado";
            if (elementos.bio) elementos.bio.value  = dadosDoBanco.bio || "Amante da natureza e defensor dos recursos hídricos.";
            
            const fotoSalva = buscarDados('guardiao_foto', "https://placehold.co/150x150/91a4ce/ffffff?text=User");
            atualizarImagensSite(fotoSalva);
            
            elementos.btnEditar?.classList.remove('hidden');
            elementos.btnMudarFoto?.classList.remove('hidden');
            if (elementos.btnAlternarModo) elementos.btnAlternarModo.textContent = "Ativar Modo Anônimo";
        } else {
            console.error("Token inválido ou expirado. Sessão comprometida.");
        }
    } catch (erro) {
        console.error("Falha ao comunicar com o servidor do MongoDB:", erro);
    }
}
 
// ==========================================
// 5. INTERAÇÕES E ATUALIZAÇÃO NO BANCO DE DADOS
// ==========================================

function abrirModal() {
    renderizarPerfil(); 
    elementos.modal?.classList.remove('oculto');
    document.getElementById('menu-lista')?.classList.remove('menu-ativo');
    document.getElementById('overlay-menu')?.classList.remove('ativo');
}

function fecharModal() {
    elementos.modal?.classList.add('oculto');
    travarEdicao();
}

function travarEdicao() {
    // Evita erro se nome e bio não existirem na página atual
    [elementos.nome, elementos.bio].forEach(el => {
        if (el) {
            el.disabled = true;
            el.classList.remove('editavel');
        }
    });
    elementos.btnSalvar?.classList.add('oculto');
    elementos.btnEditar?.classList.remove('oculto');
}

elementos.btnEditar?.addEventListener('click', () => {
    if (isAnonimo) return;
    [elementos.nome, elementos.bio].forEach(el => {
        if (el) {
            el.disabled = false;
            el.classList.add('editavel');
        }
    });
    elementos.btnEditar?.classList.add('oculto');
    elementos.btnSalvar?.classList.remove('oculto');
    elementos.nome?.focus();
});

// Salvando as edições DIRETAMENTE NO BANCO DE DADOS

elementos.btnSalvar?.addEventListener('click', async () => {
    const token = localStorage.getItem('guardias_token');
    
    try {
        const resposta = await fetch('http://127.0.0.1:3000/api/perfil', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                // Se a caixa de texto não existir, manda string vazia em vez de dar erro fatal
                nome: elementos.nome?.value || "",
                bio: elementos.bio?.value || ""
            })
        });

        if (resposta.ok) {
            const nomeSalvo = elementos.nome?.value || "Guardião";
            alert(`Dados atualizados no Servidor com sucesso!\nNome: ${nomeSalvo}`);
            travarEdicao();
        } else {
            alert("Erro ao salvar no banco de dados.");
        }
    } catch (erro) {
        console.error("Erro na comunicação:", erro);
    }
});



// ==========================================
// 6. MENU HAMBURGUER
// ==========================================

const btnHamburguer = document.getElementById('btn-hamburguer');
const menuLista     = document.getElementById('menu-lista');
const overlayMenu   = document.getElementById('overlay-menu');

function abrirMenuMobile() {
    menuLista.classList.add('menu-ativo');
    overlayMenu.classList.add('ativo');
    btnHamburguer.setAttribute('aria-expanded', 'true');
}

function fecharMenuMobile() {
    menuLista.classList.remove('menu-ativo');
    overlayMenu.classList.remove('ativo');
    btnHamburguer.setAttribute('aria-expanded', 'false');
}

btnHamburguer?.addEventListener('click', () => {
    const estaAberto = menuLista.classList.contains('menu-ativo');
    estaAberto ? fecharMenuMobile() : abrirMenuMobile();
});

// Fechar ao clicar no overlay (fundo escuro)
overlayMenu?.addEventListener('click', fecharMenuMobile);

// ==========================================
// 7. DROPDOWN MOBILE (CORRIGIDO PARA IPAD PRO)
// ==========================================

const btnMateriais = document.getElementById('btn-materiais');
const menuDropdown = document.querySelector('.menu-dropdown');

if (btnMateriais && menuDropdown) {
    btnMateriais.addEventListener('click', (e) => {
        // matchMedia sincroniza o JS exatamente com a matemática do seu CSS
        if (window.matchMedia("(max-width: 1366px)").matches) {
            e.preventDefault(); 
            e.stopPropagation(); 
            
            menuDropdown.classList.toggle('aberto');
        }
    });
}
// ==========================================
// 8. MARCAR LINK ATIVO
// ==========================================

const links    = document.querySelectorAll("nav ul li a");
const urlAtual = window.location.pathname;

links.forEach(link => {
    const href = link.getAttribute("href");
    if (href && href !== "/" && urlAtual.includes(href)) {
        link.classList.add("ativo");
    }
});

// ==========================================
// 9. CENTRAL DE ACESSIBILIDADE (FOCADO NA RAIZ DO DOCUMENTO)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // Alvo redefinido para a tag <html> para não quebrar o layout
    const raiz = document.documentElement; 

    // Restaurar preferências salvas
    if (localStorage.getItem("acessibilidade_contraste") === "true") {
        raiz.classList.add("alto-contraste");
    }
    if (localStorage.getItem("acessibilidade_daltonismo") === "true") {
        raiz.classList.add("modo-daltonismo");
    }
    const fonteSalva = localStorage.getItem("acessibilidade_fonte");
    if (fonteSalva) {
        tamanhoFonte = Number(fonteSalva);
        document.body.style.fontSize = tamanhoFonte + "%"; // A fonte continua no body, isso é seguro
    }

    renderizarPerfil();

    // Menu flutuante
    const btnMenu = document.getElementById("btn-acessibilidade");
    const menu    = document.querySelector(".acessibilidade-menu");
    btnMenu?.addEventListener("click", () => {
        menu.classList.toggle("ativo");
    });

    // Alto contraste (Agora atinge a tag HTML)
    const btnContraste = document.getElementById("btn-contraste");
    btnContraste?.addEventListener("click", () => {
        raiz.classList.toggle("alto-contraste");
        const ativo = raiz.classList.contains("alto-contraste");
        localStorage.setItem("acessibilidade_contraste", ativo);
    });

    // Daltonismo (Agora atinge a tag HTML)
    const btnDaltonismo = document.getElementById("btn-daltonismo");
    btnDaltonismo?.addEventListener("click", () => {
        raiz.classList.toggle("modo-daltonismo");
        const ativo = raiz.classList.contains("modo-daltonismo");
        localStorage.setItem("acessibilidade_daltonismo", ativo);
    });

    // Tamanho de fonte
    let tamanhoFonte = Number(localStorage.getItem("acessibilidade_fonte")) || 100;

    document.getElementById("aumentar-fonte")?.addEventListener("click", () => {
        tamanhoFonte += 10;
        document.body.style.fontSize = tamanhoFonte + "%";
        localStorage.setItem("acessibilidade_fonte", tamanhoFonte);
    });

    document.getElementById("diminuir-fonte")?.addEventListener("click", () => {
        tamanhoFonte -= 10;
        document.body.style.fontSize = tamanhoFonte + "%";
        localStorage.setItem("acessibilidade_fonte", tamanhoFonte);
    });

    // Reset geral
    document.getElementById("btn-reset-acessibilidade")?.addEventListener("click", () => {
        raiz.classList.remove("alto-contraste", "modo-daltonismo");
        tamanhoFonte = 100;
        document.body.style.fontSize = "100%";
        localStorage.removeItem("acessibilidade_contraste");
        localStorage.removeItem("acessibilidade_daltonismo");
        localStorage.removeItem("acessibilidade_fonte");
    });
});


// ==========================================
// SISTEMA DE ENCERRAMENTO DE SESSÃO (LOGOUT UNIVERSAL)
// ==========================================

elementos.btnSair?.addEventListener('click', () => {
    // 1. Destrói o passaporte real (se existir)
    localStorage.removeItem('guardias_token');
    
    // 2. Destrói a máscara de visitante (se existir)
    localStorage.removeItem('guardiao_is_anonimo');
    
    alert('Sessão encerrada com segurança. Até logo!');
    window.location.href = '/FrontEnd/HTML/entrar.html'; 
});

elementos.btnTrocarConta?.addEventListener('click', () => {
    // Mesma lógica de aniquilação total
    localStorage.removeItem('guardias_token');
    localStorage.removeItem('guardiao_is_anonimo');
    window.location.href = '/FrontEnd/HTML/entrar.html';
});

// ==========================================
// ALTERNAR MODO ANÔNIMO (COM VERIFICAÇÃO DE IDENTIDADE)
// ==========================================
elementos.btnAlternarModo?.addEventListener('click', () => {
    const token = localStorage.getItem('guardias_token');

    // Se o usuário é um fantasma absoluto (anônimo e sem token real), 
    // "sair" significa aniquilar a sessão e voltar para a estaca zero.
    if (isAnonimo && !token) {
        localStorage.removeItem('guardiao_is_anonimo'); 
        alert('Modo Visitante encerrado. Redirecionando para a tela inicial...');
        
        // Ajuste para o caminho exato da sua página da BioNova com as fotos
        window.location.href = '/FrontEnd/HTML/index.html'; 
        return; // O 'return' é a trava de segurança que impede o resto do código de rodar
    }

    // Se a máquina passou do bloco acima, significa que o usuário TEM um Token (é logado)
    // Logo, aplicamos a inversão de estado normal (incógnito temporário)
    isAnonimo = !isAnonimo;
    salvarDados('guardiao_is_anonimo', isAnonimo);
    
    if (isAnonimo) {
        alert('Modo Anônimo ativado! Seus dados de navegação estão ocultos.');
    } else {
        alert('Modo Anônimo desativado! Conectando aos dados do servidor...');
    }
    
    renderizarPerfil();
});

// Gatilhos de abertura do Perfil
elementos.btnAbrirPC?.addEventListener('click', abrirModal);
elementos.btnAbrirMobile?.addEventListener('click', abrirModal);
elementos.fechar?.addEventListener('click', fecharModal);

// ==========================================
// ROTA DE ACESSO GENÉRICO (VISITANTE)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    const btnVisitante = document.getElementById('btn-visitante');

    if (btnVisitante) {
        btnVisitante.addEventListener('click', (evento) => {
            evento.preventDefault(); 
            
            alert("Seja Bem-Vindo Ao Site Das Guardias Das Águas!!");
            
            localStorage.removeItem('guardias_token'); 
            localStorage.setItem('guardiao_is_anonimo', 'true');
            
            window.location.href = '/FrontEnd/HTML/inicial.html'; 
        });
    }
});