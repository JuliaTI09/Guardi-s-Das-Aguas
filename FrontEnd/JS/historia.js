let selecionadas = [];

let timeoutFinal;


// ABRIR MODAL

function abrirModalTimeline(idModal, idOpcao){

    const modal = document.getElementById(idModal);

    modal.style.display = "flex";

    if(!selecionadas.includes(idOpcao)){
        selecionadas.push(idOpcao);
    }

    iniciarTempoFinal();
}

function fecharModalTimeline(idModal){

    document.getElementById(idModal).style.display = "none";
}

function iniciarTempoFinal(){

    clearTimeout(timeoutFinal);

    let tempo = selecionadas.length * 6000;

    timeoutFinal = setTimeout(() => {

        mostrarMensagemFinal();

    }, tempo);

}

function mostrarMensagemFinal(){

    document.querySelectorAll(".modal").forEach(modal => {

        modal.style.display = "none";

    });

    document.querySelectorAll("main img").forEach(img => {

        img.style.display = "none";

    });

    const mensagemFinal =

    document.getElementById("mensagemFinal");

    const combinacao = selecionadas
    .sort((a,b) => a - b)
    .join("-");

    let texto = "";


    switch(combinacao){

        case "1":

            texto = `

            <div class="caixaMensagem">

                <h2> Ciências Exatas  </h2>

                <p> 

                   Você demonstrou interesse por Ciências Exatas, mostrando que gosta de lógica, cálculos e 
                   resolver problemas. Você pode começar com cursos gratuitos no SENAI e nos Institutos Federais 
                   (IFs), em áreas como Química, Eletrônica ou Edificações. Programas como o PRONATEC também 
                   oferecem oportunidades gratuitas. No futuro, cursos como Matemática, Física ou Estatística 
                   podem combinar com você.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "2":

            texto = `

            <div class="caixaMensagem">

                <h2>  Engenharia </h2>

                <p>

                    Você demonstrou interesse por Engenharia, indicando criatividade e vontade de criar 
                    soluções práticas. Cursos gratuitos no SENAI e nos IFs podem ser um ótimo começo, 
                    principalmente em Mecânica, Automação e Construção Civil. Faculdades como Engenharia Civil, 
                    Mecânica ou Elétrica podem combinar bastante com seu perfil.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "3":

            texto = `

            <div class="caixaMensagem">

                <h2>  Computação </h2>

                <p>

                    Você demonstrou interesse por Computação, mostrando curiosidade por tecnologia e inovação. 
                    Você pode começar com cursos gratuitos no SENAI, SENAC e Escola do Trabalhador 4.0, em áreas 
                    como Programação e Desenvolvimento de Sistemas. Faculdades como Ciência da Computação e 
                    Engenharia de Software podem ser excelentes escolhas.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "4":

            texto = `

            <div class="caixaMensagem">

                <h2> Ciências da Saúde </h2>

                <p>

                   Você demonstrou interesse por Ciências da Saúde, mostrando vontade de ajudar as pessoas e 
                   interesse pelo corpo humano. Cursos gratuitos no SENAC e nos IFs podem ser ótimos caminhos, 
                   como Enfermagem, Farmácia e Análises Clínicas. No futuro, Medicina, Psicologia ou Biomedicina 
                   podem combinar com você.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "1-2":

            texto = `

            <div class="caixaMensagem">

                <h2> Ciências Exatas + Engenharia  </h2>

                <p>

                  Você demonstrou interesse por Ciências Exatas e Engenharia, mostrando um perfil lógico e 
                  criativo. Cursos gratuitos no SENAI e IFs, como Mecânica, Automação e Edificações, podem ser
                  ótimas opções. Faculdades como Engenharia Civil ou Engenharia Mecânica podem combinar muito 
                  com você.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "1-3":

            texto = `

            <div class="caixaMensagem">

                <h2> Ciências Exatas + Computação </h2>

                <p>

                    Você demonstrou interesse por Ciências Exatas e Computação, indicando facilidade com lógica e 
                    tecnologia. Cursos gratuitos de Programação, Banco de Dados e Desenvolvimento de Sistemas 
                    podem ser ótimos para você. Faculdades como Ciência da Computação e Ciência de Dados podem 
                    combinar bastante com seu perfil.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "1-4":

            texto = `

            <div class="caixaMensagem">

                <h2> Ciências Exatas + Ciências da Saúde </h2>

                <p>

                    Você demonstrou interesse por Ciências Exatas e Ciências da Saúde, mostrando equilíbrio entre 
                    lógica e cuidado humano. Cursos como Biotecnologia, Química e Análises Clínicas podem ser bons
                    caminhos. Faculdades como Biomedicina, Farmácia ou Engenharia Biomédica podem combinar muito 
                    com você.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "2-3":

            texto = `
            
            <div class="caixaMensagem">

                <h2> Engenharia + Computação </h2>

                <p>

                    Você demonstrou interesse por Engenharia e Computação, mostrando um perfil inovador e 
                    tecnológico. Cursos gratuitos em Automação, Programação e Redes podem ser ótimos para 
                    começar. Faculdades como Engenharia da Computação e Engenharia de Software podem ser 
                    excelentes escolhas.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "2-4":

            texto = `

            <div class="caixaMensagem">

                <h2> Engenharia + Ciências da Saúde </h2>

                <p>

                    Você demonstrou interesse por Engenharia e Ciências da Saúde, mostrando vontade de usar 
                    tecnologia para ajudar as pessoas. Cursos como Biotecnologia e Eletromedicina podem combinar 
                    com você. Faculdades como Engenharia Biomédica e Bioengenharia podem ser ótimos caminhos.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "3-4":

            texto = `

            <div class="caixaMensagem">

                <h2>  Computação + Ciências da Saúde </h2>

                <p>

                    Você demonstrou interesse por Computação e Ciências da Saúde, indicando curiosidade por tecnologia 
                    aplicada à saúde. Cursos de Programação, Informática e Análises Clínicas podem ser boas opções. 
                    Faculdades como Bioinformática e Ciência de Dados em Saúde podem combinar bastante com você.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "1-2-3":

            texto = `

            <div class="caixaMensagem">

                <h2> Ciências Exatas + Engenharia + Computação </h2>

                <p>

                    Você demonstrou interesse por Ciências Exatas, Engenharia e Computação, mostrando um perfil lógico, 
                    criativo e inovador. Cursos em Automação, Programação e Desenvolvimento de Sistemas podem ser ótimos
                     para você. Faculdades como Engenharia da Computação e Engenharia Robótica podem combinar muito com 
                     seu perfil.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "1-2-4":

            texto = `

            <div class="caixaMensagem">

                <h2> Ciências Exatas + Engenharia + Ciências da Saúde  </h2>

                <p>

                    Você demonstrou interesse por Ciências Exatas, Engenharia e Ciências da Saúde, mostrando 
                    interesse por pesquisa e inovação. Cursos como Biotecnologia e Eletromedicina podem ser ótimos 
                    caminhos. Faculdades como Engenharia Biomédica e Biotecnologia podem combinar bastante com você.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "1-3-4":

            texto = `

            <div class="caixaMensagem">

                <h2> Ciências Exatas + Computação + Ciências da Saúde </h2>

                <p>

                    Você demonstrou interesse por Ciências Exatas, Computação e Ciências da Saúde, mostrando um perfil 
                    investigativo e tecnológico. Cursos em Programação, Banco de Dados e Biotecnologia podem ser boas escolhas. 
                    Faculdades como Bioinformática e Ciência de Dados aplicada à Saúde podem combinar muito com você.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "2-3-4":

            texto = `

            <div class="caixaMensagem">

                <h2> Engenharia + Computação + Ciências da Saúde </h2>

                <p>

                    Você demonstrou interesse por Engenharia, Computação e Ciências da Saúde, mostrando um perfil
                    inovador voltado para criar tecnologias que ajudam as pessoas. Cursos em Automação, Desenvolvimento de 
                    Sistemas e Biotecnologia podem ser ótimos caminhos. Faculdades como Engenharia Biomédica e Engenharia 
                    de Software aplicada à Saúde podem combinar muito com você.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        case "1-2-3-4":

            texto = `
            <div class="caixaMensagem">

                <h2> Ciências Exatas + Engenharia + Computação + Ciências da Saúde </h2>

                <p>

                    Você demonstrou interesse por Ciências Exatas, Engenharia, Computação e Ciências da Saúde, mostrando um
                     perfil completo e multidisciplinar. Cursos gratuitos no SENAI, SENAC, IFs e Escola do Trabalhador 4.0 
                     podem ser excelentes para começar. Faculdades como Engenharia Biomédica, Bioinformática e Inteligência
                      Artificial aplicada à Saúde podem combinar muito com você.

                </p>

                 <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

        break;

        default:

            texto = `

            <div class="caixaMensagem">

                <h2> Descubra Seu Perfil </h2>

                <p>

                Escolha uma ou mais áreas para descobrir cursos, profissões
                e caminhos que podem combinar com o seu perfil.

                </p>

                <p>

                Você poderá explorar áreas como Ciências Exatas,
                Engenharia, Computação e Ciências da Saúde.
                Cada combinação mostra possibilidades de cursos técnicos,
                faculdades e instituições reconhecidas pelo governo.

                </p>

                <p>

                Também serão apresentadas oportunidades de cursos gratuitos
                oferecidos por instituições renomadas como SENAI, SENAC,
                Institutos Federais (IFs), PRONATEC e Escola do Trabalhador 4.0.

                </p>

                <button onclick="reiniciarInteracao()" class="reiniciar ativo"> Voltar </button>

            </div>

            `;

    }

    mensagemFinal.innerHTML = texto;

    mensagemFinal.style.display = "flex";

   
}

function reiniciarInteracao(){

    selecionadas = [];

    clearTimeout(timeoutFinal);

    // ESCONDE A MENSAGEM FINAL

    document.getElementById("mensagemFinal")
    .style.display = "none";

    // MOSTRA AS IMAGENS NOVAMENTE

    document.querySelectorAll("main img")

    .forEach(img => {

        img.style.display = "block";

    });

    // FECHA MODAIS

    document.querySelectorAll(".modal")

    .forEach(modal => {

        modal.style.display = "none";

    });
}
