const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // 1. Procura o crachá no cabeçalho da requisição
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Isola apenas o código numérico

    if (!token) {
        return res.status(401).json({ erro: 'Acesso negado. Operação exige autenticação.' });
    }

    try {
        // 2. Tenta descriptografar usando a mesma chave mestra do login
        const decodificado = jwt.verify(token, process.env.JWT_SECRET || 'chave_mestra_secreta_tcc_senai');
        
        // 3. Anexa o ID do usuário diretamente na requisição para as próximas etapas
        req.usuarioId = decodificado.id; 
        
        // 4. Libera a catraca para o código continuar
        next(); 
    } catch (erro) {
        res.status(403).json({ erro: 'Token corrompido ou expirado. Faça login novamente.' });
    }
};