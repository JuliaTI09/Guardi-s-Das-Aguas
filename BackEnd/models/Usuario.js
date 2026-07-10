const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true, // Bloqueia e-mails duplicados no banco
        trim: true,
        lowercase: true // Força letras minúsculas para evitar falhas de login
    },
    senha: {
        type: String,
        required: true
    },
    bio: {
        type: String,
        default: "Amante da natureza e defensor dos recursos hídricos.",
        trim: true
    },
    fotoUrl: {
        type: String, 
        default: "https://placehold.co/150x150/91a4ce/ffffff?text=User"
    },
    isAnonimo: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true 
});

module.exports = mongoose.model('Usuario', UsuarioSchema);