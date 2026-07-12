const path = require('path');
global.crypto = require('crypto'); // <-- Esta é a arma para resolver o conflito de versão
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// A importação DEVE estar aqui em cima:
const verificarToken = require('./middlewares/auth');

// ... o resto do seu código continua igualzinho para baixo ...

const app = express();

// Configurações
app.use(cors());
app.use(express.json());

// Conexão real com o banco de dados
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('🟢 MongoDB conectado com sucesso! O cofre está aberto.'))
    .catch((erro) => console.error('🔴 Erro crítico ao conectar no MongoDB:', erro));
    const Usuario = require('./models/Usuario');
// Rota inicial de verificação
// 1. O '../' faz o servidor sair da pasta BackEnd e liberar o FrontEnd
app.use(express.static(path.join(__dirname, '../FrontEnd')));

// 2. Entrega o arquivo index.html exato que você me mostrou na foto
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../FrontEnd/HTML/index.html'));
});
// Ligar o servidor
const PORTA = 3000;
// ==========================================
// ROTA DE CADASTRO (REGISTRO DE IDENTIDADE)
// ==========================================

app.post('/api/registro', async (req, res) => {
    try {
        // 1. Recebimento dos dados enviados pela tela de cadastro
        const { nome, email, senha } = req.body;

        // 2. Validação Lógica: O banco não pode ter e-mails duplicados
        const usuarioExistente = await Usuario.findOne({ email });
        if (usuarioExistente) {
            return res.status(400).json({ erro: 'Este email já está registrado no sistema.' });
        }

        // 3. Processo de Criptografia (Hashing)
        // O "salt" adiciona uma camada de aleatoriedade matemática antes de embaralhar a senha
        const salt = await bcrypt.genSalt(10);
        const senhaCriptografada = await bcrypt.hash(senha, salt);

        // 4. Instanciando o usuário com a senha protegida
        const novoUsuario = new Usuario({
            nome,
            email,
            senha: senhaCriptografada
        });

        // 5. Salvando no cofre
        await novoUsuario.save();

        res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!' });

    } catch (erro) {
        console.error('Erro crítico no cadastro:', erro);
        res.status(500).json({ erro: 'Falha interna ao processar o registro.' });
    }
});

// ==========================================
// ROTA DE LOGIN (COM SENSORES DE RASTREAMENTO)
// ==========================================

app.post('/api/login', async (req, res) => {
    console.log("📍 [SENSOR 1] Requisição de login recebida no servidor.");
    
    try {
        const { email, senha } = req.body;
        console.log(`📍 [SENSOR 2] Dados recebidos - Email: ${email}`);

        // 1. Busca no banco
        console.log("📍 [SENSOR 3] Iniciando busca no MongoDB...");
        const usuario = await Usuario.findOne({ email });
        
        console.log("📍 [SENSOR 4] Busca concluída. Resultado:", usuario ? "Usuário encontrado" : "Nulo");
        
        if (!usuario) {
            return res.status(401).json({ erro: 'Credenciais inválidas. Verifique o e-mail e a senha.' });
        }

        // 2. Validação Matemática
        console.log("📍 [SENSOR 5] Iniciando comparação de criptografia...");
        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        
        console.log("📍 [SENSOR 6] Criptografia avaliada. Bateu?", senhaValida);
        
        if (!senhaValida) {
            return res.status(401).json({ erro: 'Credenciais inválidas. Verifique o e-mail e a senha.' });
        }

        // 3. Emissão do Token
        console.log("📍 [SENSOR 7] Gerando Token JWT...");
        const token = jwt.sign(
            { id: usuario._id }, 
            process.env.JWT_SECRET || 'chave_mestra_secreta_tcc_senai', 
            { expiresIn: '2h' } 
        );

        console.log("📍 [SENSOR 8] Token gerado. Enviando resposta de sucesso ao frontend.");
        res.status(200).json({ 
            mensagem: 'Autenticação bem-sucedida.',
            token: token
        });

    } catch (erro) {
        console.error('🔴 [ERRO CRÍTICO] Falha na operação de login:', erro);
        res.status(500).json({ erro: 'Falha interna ao processar a autenticação.' });
    }
});
// ==========================================
// ROTA DE MUDANÇA DE SENHA (SEGURANÇA)
// ==========================================
// Rota de mudança de senha SIMPLIFICADA
app.put('/api/mudar-senha', verificarToken, async (req, res) => {
    try {
        const { novaSenha } = req.body; // Removemos o senhaAtual daqui
        
        // Criptografa a nova senha diretamente
        const salt = await bcrypt.genSalt(10);
        const novaSenhaCriptografada = await bcrypt.hash(novaSenha, salt);

        // Atualiza no banco buscando pelo ID do Token (que já garante que ele está logado)
        await Usuario.findByIdAndUpdate(req.usuarioId, { senha: novaSenhaCriptografada });

        res.status(200).json({ mensagem: 'Senha alterada com sucesso!' });
    } catch (erro) {
        res.status(500).json({ erro: 'Falha ao processar mudança de senha.' });
    }
});
// ==========================================
// ROTA DE RECUPERAÇÃO DE SENHA
// ==========================================
app.post('/api/recuperar-senha', (req, res) => {
    const { email } = req.body;
    console.log("📍 [SENSOR RECUPERAÇÃO] Pedido recebido para:", email);
    
    // Resposta de sucesso para o front (mock)
    res.status(200).json({ mensagem: "E-mail processado com sucesso!" });
});
// ==========================================
// ROTAS DE PERFIL (AGORA PROTEGIDAS)
// ==========================================

// Rota para BUSCAR o perfil específico (GET)
// Note que inserimos o "verificarToken" no meio do caminho
app.get('/api/perfil', verificarToken, async (req, res) => {
    try {
        // Agora o servidor não busca mais "find()", ele busca a ID exata que o Token revelou
        const usuario = await Usuario.findById(req.usuarioId).select('-senha'); // Oculta a senha por segurança
        
        if (!usuario) return res.status(404).json({ erro: 'Perfil não encontrado no banco de dados.' });

        res.status(200).json(usuario);
    } catch (erro) {
        console.error('Erro na leitura do perfil:', erro);
        res.status(500).json({ erro: 'Falha interna na leitura de dados.' });
    }
});

// Rota para ATUALIZAR o perfil específico (PUT)
app.put('/api/perfil', verificarToken, async (req, res) => {
    try {
        const { nome, bio } = req.body;

        // Procura o usuário pelo ID do Token e atualiza os dados
        const usuarioAtualizado = await Usuario.findByIdAndUpdate(
            req.usuarioId,
            { nome, bio },
            { new: true, runValidators: true } // Devolve o documento atualizado e aplica as regras do Schema
        ).select('-senha');

        res.status(200).json({ mensagem: 'Perfil atualizado com precisão!', usuario: usuarioAtualizado });
    } catch (erro) {
        console.error('Erro ao atualizar perfil:', erro);
        res.status(500).json({ erro: 'Falha interna ao gravar alterações.' });
    }
});
app.listen(PORTA, () => {
    console.log(`🚀 Servidor rodando estrategicamente na porta ${PORTA}`);
});