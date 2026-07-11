
const diasContainer = document.getElementById("dias");
const mesAno = document.getElementById("mesAno");
const eventoTexto = document.getElementById("eventoTexto");

let dataAtual = new Date();

/* =========================================
   EVENTOS FIXOS
   MEIO AMBIENTE + MULHERES + GUARDIÃS
========================================= */

const eventosFixos = {

    /* JANEIRO */

    "0-24": {

        titulo: "Dia Internacional da Educação",
        descricao: "Reflexão sobre educação ambiental e transformação social."

    },

    /* FEVEREIRO */

    "1-2": {

        titulo: "Dia Mundial das Zonas Úmidas",
        descricao: "Conscientização sobre preservação de rios, lagos e manguezais."

    },

    "1-11": {

        titulo: "Dia Internacional das Mulheres e Meninas na Ciência",
        descricao: "Valorização da presença feminina nas áreas científicas."

    },

    "1-20": {

        titulo: "Palestra: Mulheres na Engenharia Ambiental",
        descricao: "Discussão sobre protagonismo feminino na ciência."

    },

    /* MARÇO */

    "2-8": {

        titulo: "Dia Internacional da Mulher",
        descricao: "Debates sobre igualdade, ciência e representatividade feminina."

    },

    "2-18": {

        titulo: "Responsabilidade Ambiental e Cidadania",
        descricao: "Discussão sobre conservação da água e saúde pública."

    },

    "2-21": {

        titulo: "Dia Internacional das Florestas",
        descricao: "Importância da conservação ambiental."

    },

    "2-22": {

        titulo: "Dia Mundial da Água",
        descricao: "Ação educativa e conscientização ambiental."

    },

    /* ABRIL */

    "3-7": {

        titulo: "Dia Mundial da Saúde",
        descricao: "Relação entre saneamento básico e saúde pública."

    },

    "3-15": {

        titulo: "Ferramentas de Monitoramento Ambiental",
        descricao: "Análises da qualidade da água."

    },

    "3-22": {

        titulo: "Dia da Terra",
        descricao: "Reflexão sobre preservação ambiental."

    },

    "3-26": {

        titulo: "Mostra Extensionista do INBIO",
        descricao: "Exposição científica e conscientização ambiental."

    },

    /* MAIO */

    "4-3": {

        titulo: "Feira Ciência Viva",
        descricao: "Apresentação de pesquisas ambientais."

    },

    "4-6": {

        titulo: "Semana da Água",
        descricao: "Discussões sobre recursos hídricos."

    },

    "4-12": {

        titulo: "Palestra: Poluição e Saúde",
        descricao: "Impactos ambientais na saúde humana."

    },

    "4-15": {

        titulo: "Semana das Profissões",
        descricao: "Participação das Guardiãs das Águas."

    },

    "4-18": {

        titulo: "Mutirão de Limpeza Ambiental",
        descricao: "Ação comunitária em córregos urbanos."

    },

    "4-20": {

        titulo: "Saneamento Básico e Consumo Consciente",
        descricao: "Atividades educativas sobre desperdício de água."

    },

    /* JUNHO */

    "5-5": {

        titulo: "Dia Mundial do Meio Ambiente",
        descricao: "Campanhas e oficinas ambientais."

    },

    "5-8": {

        titulo: "Dia Mundial dos Oceanos",
        descricao: "Conscientização sobre poluição marinha."

    },

    "5-17": {

        titulo: "Oficina de Compostagem",
        descricao: "Aprendizado sobre resíduos orgânicos."

    },

    "5-26": {

        titulo: "Seminário de Educação Ambiental",
        descricao: "Discussão sobre transformação social pela ciência."

    },

    /* JULHO */

    "6-10": {

        titulo: "Visita Técnica",
        descricao: "Visita à estação de tratamento de água."

    },

    "6-11": {

        titulo: "Dia Mundial da População",
        descricao: "Debate sobre recursos naturais."

    },

    "6-19": {

        titulo: "Projeto Água Limpa",
        descricao: "Análise da qualidade da água."

    },

    /* AGOSTO */

    "7-9": {

        titulo: "Feira Científica Escolar",
        descricao: "Apresentação de experimentos ambientais."

    },

    "7-12": {

        titulo: "Dia Internacional da Juventude",
        descricao: "Participação jovem nas transformações ambientais."

    },

    "7-25": {

        titulo: "Mudanças Climáticas",
        descricao: "Discussão sobre impactos ambientais."

    },

    /* SETEMBRO */

    "8-5": {

        titulo: "Dia da Amazônia",
        descricao: "Preservação das florestas e biodiversidade."

    },

    "8-16": {

        titulo: "Proteção da Camada de Ozônio",
        descricao: "Importância do equilíbrio climático."

    },

    "8-21": {

        titulo: "Plantio Coletivo",
        descricao: "Recuperação ambiental de áreas degradadas."

    },

    /* OUTUBRO */

    "9-10": {

        titulo: "Quebrando a Barreira da Invisibilidade",
        descricao: "Evento sobre mulheres na ciência."

    },

    "9-11": {

        titulo: "Dia Internacional das Meninas",
        descricao: "Valorização da educação feminina."

    },

    "9-15": {

        titulo: "Dia Internacional das Mulheres Rurais",
        descricao: "Reconhecimento do trabalho feminino no campo."

    },

    "9-24": {

        titulo: "Ciência e Transformação Social",
        descricao: "Integração entre ciência e comunidade."

    },

    /* NOVEMBRO */

    "10-13": {

        titulo: "Ciência Viva",
        descricao: "Exposição de pesquisas ambientais."

    },

    "10-19": {

        titulo: "Dia Mundial do Saneamento",
        descricao: "Reflexão sobre acesso à água."

    },

    "10-28": {

        titulo: "Mostra Científica das Guardiãs",
        descricao: "Exposição dos projetos do ano."

    },

    /* DEZEMBRO */

    "11-5": {

        titulo: "Encerramento das Guardiãs",
        descricao: "Celebração das atividades desenvolvidas."

    },

    "11-11": {

        titulo: "Dia Internacional das Montanhas",
        descricao: "Conservação dos ecossistemas."

    },

    "11-15": {

        titulo: "Retrospectiva Ambiental",
        descricao: "Resumo das ações ambientais do ano."

    }

};

/* =========================================
   EVENTOS ESPECÍFICOS DAS GUARDIÃS
========================================= */

const eventosGuardias = {

    "2025-2-22": {

        titulo: "Dia Mundial da Água",
        descricao: "Ação educativa no Parque do Sabiá com conscientização ambiental."

    },

    "2025-3-26": {

        titulo: "V Mostra Extensionista do INBIO",
        descricao: "Exposição científica e diálogo com a comunidade."

    },

    "2025-4-15": {

        titulo: "Semana das Profissões da UFTM",
        descricao: "Apresentação do projeto Guardiãs das Águas."

    },

    "2025-5-5": {

        titulo: "Saneamento Básico e Consumo Consciente",
        descricao: "Atividades educativas sobre uso responsável da água."

    },

    "2025-6-10": {

        titulo: "Água e Fontes Poluidoras",
        descricao: "Discussão sobre poluição hídrica e impactos ambientais."

    },

    "2025-7-12": {

        titulo: "Ferramentas de Monitoramento Ambiental",
        descricao: "Análise da qualidade da água e estudos ambientais."

    },

    "2025-8-18": {

        titulo: "Órgãos Públicos e Fiscalização Ambiental",
        descricao: "Debates sobre leis ambientais e proteção dos corpos d'água."

    },

    "2025-9-24": {

        titulo: "Transformação Social pela Ciência",
        descricao: "Integração entre universidade, ciência e sociedade."

    },

    "2025-10-20": {

        titulo: "II Simpósio de Ciência e Tecnologia",
        descricao: "Participação das Guardiãs com destaque em comunicação oral."

    },

    "2025-10-13": {

        titulo: "Ciência Viva 2025",
        descricao: "Premiações científicas das alunas bolsistas."

    },

    "2025-2-8": {

        titulo: "Raízes e Reflexos",
        descricao: "Evento sobre ancestralidade, beleza e ciência."

    },

    "2025-9-10": {

        titulo: "Quebrando a Barreira da Invisibilidade",
        descricao: "Evento sobre mulheres nas ciências."
        
    }

};

/* =========================================
   RENDERIZAR CALENDÁRIO
========================================= */

function renderizarCalendario(){

    diasContainer.innerHTML = "";

    const ano = dataAtual.getFullYear();
    const mes = dataAtual.getMonth();

    const primeiroDia = new Date(ano, mes, 1).getDay();

    const ultimoDia = new Date(ano, mes + 1, 0).getDate();

    const meses = [

        "Janeiro",
        "Fevereiro",
        "Março",
        "Abril",
        "Maio",
        "Junho",
        "Julho",
        "Agosto",
        "Setembro",
        "Outubro",
        "Novembro",
        "Dezembro"

    ];

    mesAno.innerText = `${meses[mes]} ${ano}`;

    /* ESPAÇOS VAZIOS */

    for(let i = 0; i < primeiroDia; i++){

        const vazio = document.createElement("div");

        diasContainer.appendChild(vazio);

    }

    /* DIAS */

    for(let dia = 1; dia <= ultimoDia; dia++){

        const chave = `${mes}-${dia}`;

        const chaveFixa = `${mes}-${dia}`;

        const chaveCompleta = `${ano}-${mes}-${dia}`;

        const evento =
            eventosGuardias[chaveCompleta] ||
            eventosFixos[chaveFixa];

        const divDia = document.createElement("div");

        divDia.classList.add("dia");

        if(evento){

            divDia.classList.add("evento");

        }

        divDia.innerText = dia;

        divDia.addEventListener("click", () => {

            if(evento){

                eventoTexto.innerHTML = `

                    <h3>${dia}/${mes + 1}/${ano}</h3>

                    <strong>${evento.titulo}</strong>

                    <p>${evento.descricao}</p>

                `;

            }else{

                eventoTexto.innerHTML = `

                    <h3>${dia}/${mes + 1}/${ano}</h3>

                    <p>Nenhum evento programado.</p>

                `;

            }

        });

        diasContainer.appendChild(divDia);

    }

}

/* =========================================
   BOTÕES DO CALENDÁRIO
========================================= */

function proximoMes(){

    dataAtual.setMonth(dataAtual.getMonth() + 1);

    renderizarCalendario();

}

function voltarMes(){

    dataAtual.setMonth(dataAtual.getMonth() - 1);

    renderizarCalendario();

}

/* =========================================
   ABRIR E FECHAR NOTÍCIAS
========================================= */

const botoes = document.querySelectorAll(".btn-ler");

botoes.forEach(botao => {

    botao.addEventListener("click", () => {

        const card = botao.closest(".card-noticia");

        card.classList.toggle("aberto");

        if(card.classList.contains("aberto")){

            botao.innerText = "Fechar matéria";

        }else{

            botao.innerText = "Ler matéria completa";

        }

    });

});

/* =========================================
   INICIAR CALENDÁRIO
========================================= */

renderizarCalendario();