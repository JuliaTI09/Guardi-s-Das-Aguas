const path = require('path');
global.crypto = require('crypto'); // <-- Arma para resolver conflito de versão
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// A importação DEVE estar aqui em cima:
const verificarToken = require('./middlewares/auth');

const app = express();

// Configurações
app.use(cors());
app.use(express.json());

// Conexão real com o banco de dados
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('🟢 MongoDB conectado com sucesso! O cofre está aberto.'))
    .catch((erro) => console.error('🔴 Erro crítico ao conectar no MongoDB:', erro));

const Usuario = require('./models/Usuario');

// ==========================================
// ROTAS ESTÁTICAS HÍBRIDAS (Render + Local)
// ==========================================
// 1. Libera o CSS, Imagens e JS (Caminhos absolutos do front)
app.use('/FrontEnd', express.static(path.join(__dirname, '../FrontEnd')));

// 2. Libera a navegação direta entre as páginas HTML (Caminhos relativos)
app.use(express.static(path.join(__dirname, '../FrontEnd/HTML')));

// Rota inicial de verificação (Entrega o index)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../FrontEnd/HTML/index.html'));
});

// ==========================================
// ROTA DE CADASTRO (REGISTRO DE IDENTIDADE)
// ==========================================
app.post('/api/registro', async (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        const usuarioExistente = await Usuario.findOne({ email });
        if (usuarioExistente) {
            return res.status(400).json({ erro: 'Este email já está registrado no sistema.' });
        }

        const salt = await bcrypt.genSalt(10);
        const senhaCriptografada = await bcrypt.hash(senha, salt);

        const novoUsuario = new Usuario({
            nome,
            email,
            senha: senhaCriptografada
        });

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

        console.log("📍 [SENSOR 3] Iniciando busca no MongoDB...");
        const usuario = await Usuario.findOne({ email });
        
        console.log("📍 [SENSOR 4] Busca concluída. Resultado:", usuario ? "Usuário encontrado" : "Nulo");
        
        if (!usuario) {
            return res.status(401).json({ erro: 'Credenciais inválidas. Verifique o e-mail e a senha.' });
        }

        console.log("📍 [SENSOR 5] Iniciando comparação de criptografia...");
        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        
        console.log("📍 [SENSOR 6] Criptografia avaliada. Bateu?", senhaValida);
        
        if (!senhaValida) {
            return res.status(401).json({ erro: 'Credenciais inválidas. Verifique o e-mail e a senha.' });
        }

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
app.put('/api/mudar-senha', verificarToken, async (req, res) => {
    try {
        const { novaSenha } = req.body; 
        
        const salt = await bcrypt.genSalt(10);
        const novaSenhaCriptografada = await bcrypt.hash(novaSenha, salt);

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
    
    res.status(200).json({ mensagem: "E-mail processado com sucesso!" });
});

// ==========================================
// ROTAS DE PERFIL (PROTEGIDAS)
// ==========================================
app.get('/api/perfil', verificarToken, async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.usuarioId).select('-senha'); 
        
        if (!usuario) return res.status(404).json({ erro: 'Perfil não encontrado no banco de dados.' });

        res.status(200).json(usuario);
    } catch (erro) {
        console.error('Erro na leitura do perfil:', erro);
        res.status(500).json({ erro: 'Falha interna na leitura de dados.' });
    }
});

app.put('/api/perfil', verificarToken, async (req, res) => {
    try {
        const { nome, bio } = req.body;

        const usuarioAtualizado = await Usuario.findByIdAndUpdate(
            req.usuarioId,
            { nome, bio },
            { new: true, runValidators: true } 
        ).select('-senha');

        res.status(200).json({ mensagem: 'Perfil atualizado com precisão!', usuario: usuarioAtualizado });
    } catch (erro) {
        console.error('Erro ao atualizar perfil:', erro);
        res.status(500).json({ erro: 'Falha interna ao gravar alterações.' });
    }
});

// Ligar o servidor
const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => {
    console.log(`🚀 Servidor rodando estrategicamente na porta ${PORTA}`);
});