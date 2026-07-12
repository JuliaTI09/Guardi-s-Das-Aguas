// ==========================================
// 1. BOTÃO DE ACESSO
// ==========================================

document.getElementById('btn-jogos')?.addEventListener('click', function () {
    window.location.href = '/FrontEnd/HTML/jogos.html';
});

document.getElementById('btn-quiz')?.addEventListener('click', function () {
    window.location.href = '/FrontEnd/HTML/quiz.html';
});

document.getElementById('btn-artigo')?.addEventListener('click', function () {
    window.location.href = '/FrontEnd/HTML/artigo.html';
});

document.getElementById('btn-mapa')?.addEventListener('click', function () {
    window.location.href = '/FrontEnd/HTML/mapa.html';
});

document.getElementById('btn-mD')?.addEventListener('click', function () {
    window.location.href = '/FrontEnd/HTML/mD.html';
});


// ==========================================
// RESUMOS DOS ARTIGOS
// ==========================================

const resumos = {

    artigo1: {

        titulo: "Como a Sociedade Enxerga o Meio Ambiente e a Água",

        texto: `

       Esse artigo fala sobre como as pessoas enxergam o meio ambiente e a água no dia a dia. Os pesquisadores quiseram entender quais ideias vêm primeiro na 
       cabeça das pessoas quando elas pensam nesses temas.

       Para isso, eles entrevistaram 150 moradores de Florianópolis, divididos por idade e sexo. As pessoas respondiam palavras e ideias que lembravam 
       quando ouviam os termos “meio ambiente” e “água”. Depois, os pesquisadores analisaram essas respostas usando programas específicos e uma teoria
       chamada “núcleo central”, que ajuda a descobrir quais ideias são mais importantes dentro de uma representação social.

       Os resultados mostraram que, quando as pessoas pensam em meio ambiente, elas associam principalmente à natureza, aos recursos naturais, ao cuidado 
       ambiental e também à saúde e qualidade de vida. Já a água foi vista como algo essencial para a vida, para a saúde e para as atividades do cotidiano, mas também
        apareceu muito a preocupação com poluição e desperdício.
        `
    },

    artigo2: {

        titulo: "Educação Ambiental e Sustentabilidade nas Escolas",

        texto: `
        O artigo fala sobre a importância da educação ambiental para criar uma sociedade mais sustentável. As autoras explicam que o consumo exagerado e a falta 
        de consciência ambiental aumentam problemas como poluição, desperdício e degradação da natureza.

        O texto defende que as escolas têm um papel fundamental em ensinar crianças e jovens a cuidar do meio ambiente, desenvolvendo 
        hábitos mais conscientes desde cedo. Também mostra exemplos de projetos ambientais realizados em escolas de Bombinhas, como hortas escolares e
        palestras sobre preservação.

        No final, o artigo conclui que a educação ambiental é uma das principais formas de alcançar a sustentabilidade e diminuir os impactos causados 
        pelo ser humano na natureza. 


        `
    },

    artigo3: {

        titulo: "Percepções Sobre Meio Ambiente e Recursos Hídricos",

        texto: `
        Esse artigo fala sobre como as pessoas enxergam o meio ambiente e a água no dia a dia. Os pesquisadores quiseram entender quais ideias vêm 
        primeiro na cabeça das pessoas quando elas pensam nesses temas.

        Para isso, eles entrevistaram 150 moradores de Florianópolis, divididos por idade e sexo. As pessoas respondiam palavras e ideias que lembravam 
        quando ouviam os termos “meio ambiente” e “água”. Depois, os pesquisadores analisaram essas respostas usando programas específicos e uma teoria chamada
        “núcleo central”, que ajuda a descobrir quais ideias são mais importantes dentro de uma representação social.

        Os resultados mostraram que, quando as pessoas pensam em meio ambiente, elas associam principalmente à natureza, aos recursos naturais, 
        ao cuidado ambiental e também à saúde e qualidade de vida. Já a água foi vista como algo essencial para a vida, para a saúde e para as atividades
         do cotidiano, mas também apareceu muito a preocupação com poluição e desperdício.
        `
    },

    artigo5: {

        titulo: "Educação Ambiental e Preservação da Biodiversidade",

        texto: `
       O artigo “Educação Ambiental e preservação da biodiversidade: relato de um estudo de caso em distintas realidades escolares” analisa como estudantes de
        escolas da zona urbana e rural entendem o meio ambiente e a biodiversidade. Os pesquisadores quiseram descobrir o que os alunos já sabiam sobre animais 
        da fauna regional e sobre preservação ambiental. 

        O estudo mostrou que muitos alunos têm conhecimentos básicos sobre meio ambiente, mas ainda existem dificuldades e falta de informação sobre a
         biodiversidade da própria região onde vivem. Por isso, os autores defendem que a Educação Ambiental precisa ser trabalhada de forma mais prática e
          próxima da realidade dos estudantes.

        A pesquisa também propôs oficinas e capacitação para professores, ajudando as escolas a desenvolverem projetos ambientais mais eficientes.
         A ideia principal do artigo é mostrar que a Educação Ambiental pode ajudar os alunos a valorizarem mais a natureza e criarem atitudes de preservação
          no dia a dia. 
        `
    },

    artigo6: {

        titulo: "Desmatamento no Brasil: Causas e Desafios",

        texto: `
        O artigo “Causas do desmatamento no Brasil e seu ordenamento no contexto mundial” analisa os principais fatores que provocam o desmatamento no Brasil, 
        especialmente na Amazônia, e compara a situação brasileira com outros países do mundo.

        Os autores explicam que o desmatamento está muito ligado ao crescimento econômico, à expansão da agropecuária, da agricultura e da ocupação de novas áreas. 
        Muitas vezes, as florestas são derrubadas para abrir espaço para criação de gado, plantações ou exploração de madeira.

        O texto também mostra que o Brasil aparece entre os países com maiores índices de desmatamento, principalmente por causa da grande extensão da Amazônia.
        Ao mesmo tempo, o artigo destaca que existem políticas ambientais e leis tentando diminuir esse problema, mas que ainda há dificuldades na fiscalização e 
        no controle das atividades ilegais.

        No geral, o estudo conclui que o desmatamento não acontece por um único motivo, mas por vários fatores econômicos, sociais e políticos juntos.
        Além disso, os autores defendem que é preciso equilibrar desenvolvimento econômico e preservação ambiental para evitar maiores impactos na natureza 
        e no clima.    
        `
    },

    artigo7:{

        titulo: "Energias Renováveis e o Futuro Sustentável",

        texto:`
        Esse artigo fala sobre a importância das energias renováveis e como elas podem ajudar a diminuir os impactos ambientais causados pelos combustíveis fósseis, 
        como petróleo, carvão e gás natural. O texto mostra que o aumento da poluição e das mudanças climáticas fez vários países começarem a investir mais em fontes 
        de energia limpa, como solar, eólica, hidroelétrica, geotérmica e biocombustíveis.

        Os autores explicam que a energia é essencial para a economia e para o funcionamento da sociedade, mas o uso exagerado de combustíveis fósseis aumenta 
        a emissão de gases do efeito estufa e contribui para o aquecimento global. Por isso, muitos países estão tentando mudar suas matrizes energéticas para fontes 
        mais sustentáveis.

        O artigo também apresenta vantagens e desvantagens de diferentes tipos de energia renovável. A energia hidrelétrica, por exemplo, é considerada eficiente e
        limpa, mas pode causar grandes impactos ambientais e inundações. Já a energia solar e a eólica são vistas como alternativas promissoras porque poluem menos e
        têm grande potencial de crescimento no futuro.

        Além disso, o texto fala sobre geopolítica da energia, mostrando que países que dominam tecnologias de energias renováveis podem ganhar mais poder 
        econômico e estratégico no cenário mundial. Também destaca que ainda existem desafios, como altos custos, falta de infraestrutura e necessidade de políticas
        públicas para incentivar o uso dessas energias.

        No final, os autores concluem que a transição para energias renováveis é fundamental para alcançar o desenvolvimento sustentável, reduzir impactos ambientais 
        e garantir energia para as próximas gerações.
        `

    }

};

// ==========================================
// ABRIR RESUMO
// ==========================================

function abrirResumo(id) {

    const artigo = resumos[id];

    document.getElementById("conteudo-resumo").innerHTML = `
        <h2>${artigo.titulo}</h2>
        <p>${artigo.texto}</p>
    `;

    document
        .getElementById("modal-resumo")
        .classList.remove("hidden");
}

// ==========================================
// FECHAR RESUMO
// ==========================================

function fecharResumo() {

    document
        .getElementById("modal-resumo")
        .classList.add("hidden");
}

// ==========================================
// FECHAR CLICANDO FORA
// ==========================================

window.addEventListener("click", function (event) {

    const modal = document.getElementById("modal-resumo");

    if (event.target === modal) {

        fecharResumo();

    }

});

if (window.innerWidth <= 1024) {

    const botao = document.getElementById("btn-reciclagem");

    botao.textContent = "Disponível apenas no PC";
    botao.removeAttribute("href");
    botao.style.pointerEvents = "none";
    botao.style.opacity = "0.6";
    botao.style.background = "#ccc";
    botao.style.color = "#555";
}