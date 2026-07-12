// ==========================================
// SISTEMA CENTRAL DE BLINDAGEM DE ROTAS
// ==========================================

(function() {
    const token = localStorage.getItem('guardias_token');
    
    // Resgata o estado do modo anônimo da memória, garantindo que seja lido como booleano
    const isAnonimo = localStorage.getItem('guardiao_is_anonimo') === 'true';

    // Se a máquina constatar ausência de token E ausência de modo anônimo, aborta a operação
    if (!token && !isAnonimo) {
        alert("Acesso restrito. Identifique-se na portaria do sistema.");
        window.location.replace('/FrontEnd/HTML/index.html'); // Ajuste o caminho se necessário
    }
})();