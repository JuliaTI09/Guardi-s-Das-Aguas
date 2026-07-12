// ==========================================
// RENDERIZAÇÃO E TEXTOS DAS UNIDADES
// ==========================================

function criarUnidade(dados) {

    return `

    <section id="${dados.id}" class="cidade hidden">

        <div class="unidade-header" style="background-image: url('${dados.img1}');">

            <button class="voltar" onclick="fecharCidade()">← VOLTAR AO MAPA</button>

            <h2>${dados.nome}</h2>

        </div>

        <div class="unidade-corpo">

            <div class="col-principal">

                <div class="card-detalhe" style="animation-delay: 0.1s;">

                    <h3>🌱 O Escudo Ambiental</h3>

                    <p>${dados.projetos}</p>

                </div>

                <div class="card-detalhe" style="animation-delay: 0.2s;">

                    <h3>🤝 Impacto e Transformação Social</h3>

                    <p>${dados.impacto}</p>

                </div>

                <div class="card-detalhe" style="animation-delay: 0.3s;">

                    <h3>📊 Inteligência e Monitoramento</h3>

                    <p>${dados.monitoramento}</p>

                </div>

            </div>

            <aside class="col-lateral">

                <div class="imagem-lateral" style="animation-delay: 0.4s;">

                    <img src="${dados.img2}" alt="Ação no município de ${dados.nome}">

                </div>

                <div class="imagem-lateral" style="animation-delay: 0.5s;">

                    <img src="${dados.img1}" alt="Cenário de ${dados.nome}">

                </div>

            </aside>

        </div>

        <div class="unidade-rodape">

            <div class="mini-card" onclick="toggleInfo('${dados.id}','premios')">

                <img src="/FrontEnd/IMG/premiacao.png" alt="Prêmios">

                <p>O Reconhecimento</p>

            </div>

            <div class="mini-card" onclick="toggleInfo('${dados.id}','equipe')">

                <img src="/FrontEnd/IMG/frente.png" alt="Equipe">

                <p>A Linha de Frente</p>

            </div>

            <div class="mini-card" onclick="toggleInfo('${dados.id}','acoes')">

                <img src="/FrontEnd/IMG/mobilizacao.png" alt="Ações e Educação Ambiental">

                <p>Mobilização e Ação</p>

            </div>

        </div>

        <div id="info-${dados.id}" class="info-extra hidden"></div>

    </section>

    `;

}

const unidadesParaGerar = [

    {
        id: "uberlandia",
        nome: "Uberlândia",
        img1: "/FrontEnd/IMG/img1-Uberlandia.png",
        img2: "/FrontEnd/IMG/img2-Uberlandia.jpg",
        projetos: "No epicentro tecnológico de Minas Gerais, o polo de Uberlândia articula uma verdadeira vanguarda científica através de quatro frentes de atuação: os núcleos SENAI, Alda Mota, Frei Egídio e Futuras Cientistas. A missão não é apenas observar, mas intervir, desenvolvendo desde tecnologias arquitetônicas digitais até a criação complexa de filtros agroecológicos capazes de transformar águas residuais em fontes de vida para o solo local.",
        impacto: "A verdadeira revolução desta unidade reside na quebra de paradigmas. Ao fomentar o protagonismo científico feminino de forma feroz, o projeto resgata espaços urbanos esquecidos, devolvendo dignidade, saúde pública e uma sensação de pertencimento implacável à comunidade local. É a ciência deixando os laboratórios e mudando realidades de porta em porta.",
        monitoramento: "Um controle cirúrgico é aplicado sobre as bacias da região. Através de coletas metódicas, a equipe isola parâmetros críticos como taxas de oxigênio dissolvido, flutuações de pH e proliferação de coliformes. O resultado é um mapeamento biológico preciso, um verdadeiro raio-X da saúde hídrica da metrópole.",
        premios: "Consagrou-se como uma força imparável no cenário regional de sustentabilidade. O reconhecimento institucional valida o rigor metodológico de jovens cientistas que provaram ser capazes de inovar onde sistemas tradicionais falharam.",
        equipe: "Orquestradas pelas mentes estratégicas de Jeamylle Nilin e Claudiene Santos, a equipe atua como um mecanismo perfeitamente calibrado. Conta com especialistas emergentes nas áreas de físico-química, análise microbiológica, design de experiência e desenvolvimento web de alta performance.",
        acoes: "A teoria não sobrevive sem a ação. A unidade coordena mutirões externos táticos, elaboração de cartografias para controle geográfico, produção de peças documentais incisivas e o enfrentamento direto de crimes ambientais através de fóruns abertos com o poder público."
    },
    {
        id: "uberaba",
        nome: "Uberaba",
        img1: "/FrontEnd/IMG/img1-Uberaba.png",
        img2: "/FrontEnd/IMG/img2-Uberaba.webp",
        projetos: "Operando na linha de frente da ecotoxicologia, a unidade de Uberaba decodifica ameaças invisíveis. O núcleo realiza ensaios profundos sobre a toxicidade oculta de detergentes comerciais e conduz laudos microbiológicos contundentes em zonas rurais, diagnosticando as feridas abertas do córrego da Univerdecidade.",
        impacto: "A informação é a melhor vacina contra a degradação. Ao alertar populações isoladas sobre os perigos da contaminação química cruzada, o projeto atua como um escudo preventivo, salvando ecossistemas agrários de colapsos silenciosos e protegendo a segurança alimentar da região.",
        monitoramento: "A natureza possui seus próprios sensores. A equipe utiliza macroinvertebrados bentônicos como sentinelas biológicas para atestar a pureza das águas, cruzando esses dados com índices ecológicos rigorosos (BMWP) para detectar a presença letal de bactérias patogênicas.",
        premios: "Exaltada pela elite acadêmica, a unidade recebeu honrarias por elevar o padrão dos ensaios laboratoriais ecotoxicológicos realizados por jovens estudantes a níveis de pesquisa universitária avançada.",
        equipe: "Sob a liderança tática de Júlia, Karla e Mariah, a unidade funciona como um batalhão intelectual coeso. Não existem coadjuvantes; todas as estudantes assumem a responsabilidade frontal na execução dos testes e na propagação da ciência pura.",
        acoes: "As ações extrapolam os muros do laboratório. Realizam infiltrações educacionais nas escolas e coletas ativas em residências rurais, executando campanhas estaduais maciças que expõem a realidade hídrica sem filtros para a sociedade."
    },
    {
        id: "recife",
        nome: "Recife",
        img1: "/FrontEnd/IMG/img1-Recife.webp",
        img2: "/FrontEnd/IMG/img2-Recife.jpg",
        projetos: "Um mergulho profundo na história e na dor do Capibaribe. O projeto traça a anatomia da poluição de um dos rios mais icônicos do país, mapeando cirurgicamente a degradação desde a região de Toritama até o sufocamento hídrico na complexa Região Metropolitana do Recife.",
        impacto: "É uma ruptura de privilégios. Mulheres oriundas de cenários de extrema vulnerabilidade social tomam de assalto a narrativa científica. Ao dominarem a química e a sociologia, elas deixam de ser estatísticas e tornam-se as arquitetas da salvação do próprio território.",
        monitoramento: "Expedições implacáveis de campo alimentam um banco de dados vivo. Através de análises físico-químicas em tempo real, a equipe documenta a escalada da toxicidade, fornecendo provas inegáveis da agressão humana contra a bacia hidrográfica pernambucana.",
        premios: "Aclamado pelo seu peso social, o projeto arrebatou prêmios por sua capacidade rara de interseccionar as ciências exatas duras com a complexidade urgente da sociologia e dos direitos humanos.",
        equipe: "A estrutura de ataque é dividida em células especializadas: Amarílis e Maria Clara monitoram a cabeceira no Alto Capibaribe; Emily e Emilly Vitória guardam o delta urbano; enquanto Emilly e Kauane investigam os danos colaterais sofridos pelas populações ribeirinhas.",
        acoes: "O engajamento é corpo a corpo. O grupo atua nas artérias das comunidades marginais ao rio, traduzindo dados químicos assustadores em campanhas de emancipação popular, exigindo ações concretas contra o estrangulamento da vida marinha e humana."
    },
    {
        id: "aracaju",
        nome: "Aracaju",
        img1: "/FrontEnd/IMG/img1-Aracaju.jpg",
        img2: "/FrontEnd/IMG/img2-Aracaju.webp",
        projetos: "A Praia de Atalaia, coração do turismo sergipano, encontrou suas guardiãs. A unidade de Aracaju não aceita a lógica do descarte; ela reescreve o destino dos resíduos sólidos costeiros, transformando aquilo que sufocaria o oceano em inovação biotecnológica e matéria-prima pura.",
        impacto: "O domínio da economia circular aplicada. Ao provar que a conservação costeira é lucrativa e vital, o projeto garante que a beleza monumental das praias de Sergipe não seja sacrificada pelo turismo predatório, protegendo as próximas gerações.",
        monitoramento: "Vigilância ininterrupta da faixa de areia aliada à inteligência de laboratório. A equipe rastreia as dinâmicas da poluição litorânea para desenhar e executar bioprotótipos impressionantes extraídos da biomassa local.",
        premios: "Uma verdadeira potência em inovação jovem. Reverenciada por entidades ambientais por fundir o empreendedorismo ecológico audaz com a preservação estrita do ecossistema costeiro do nordeste.",
        equipe: "Liderada pela coordenação estratégica de Vivian Chantel nas mídias, a linha de ação conta com o avanço de Maria Caroline e Lyvia na coleta pesada, culminando nas mãos de Aline e Inara, as arquitetas responsáveis por modelar novos bioprotótipos à base da flora litorânea.",
        acoes: "Uma blitz cultural contínua. As alunas tomam o controle das mídias e do calçadão, promovendo uma mobilização estadual agressiva que desafia turistas e moradores a alterarem permanentemente sua relação com o lixo oceânico."
    },
    {
        id: "juazeiro",
        nome: "Juazeiro do Norte",
        img1: "/FrontEnd/IMG/img1-Juazeiro.jpg",
        img2: "/FrontEnd/IMG/img2-Juazeiro.jpg",
        projetos: "No coração árido e resiliente do semiárido cearense, a gestão da água é uma questão de sobrevivência absoluta. O núcleo executa uma dissecação socioambiental severa das bacias da região, confrontando a realidade através da avaliação ecotoxicológica minuciosa do Riacho das Timbaúbas.",
        impacto: "Em um território onde cada gota tem peso de ouro, a formação dessas jovens como sentinelas científicas multiplica exponencialmente a proteção do recurso mais escasso e brutalmente disputado do Nordeste brasileiro.",
        monitoramento: "A botânica a serviço da denúncia. Utilizando sementes sensíveis de pepino e couve como cobaias ecológicas, o grupo comprova fisicamente o estrago invisível que os contaminantes pesados causam aos lençóis freáticos milenares da região.",
        premios: "Reconhecimento máximo pela habilidade impecável de traduzir coletas químicas complexas e áridas em mapeamentos visuais instigantes, chocantes e de fácil digestão para as authorities.",
        equipe: "Um conselho tático letal: Brendha foca nos danos à saúde pública, Denise comanda as frentes ecotoxicológicas, Isabel traduz números crus em inteligência visual geométrica, e Júlia orquestra a narrativa que leva a verdade ao grande público.",
        acoes: "Elas não aceitam o silêncio. Por meio de palestras e confrontos abertos de educação ambiental, democratizam o conhecimento sobre doenças de veiculação hídrica, armando a população cearense com fatos irrefutáveis."
    },
    {
        id: "coari",
        nome: "Coari",
        img1: "/FrontEnd/IMG/img1-Coari.jpg",
        img2: "/FrontEnd/IMG/img2-Coari.jpg",
        projetos: "A vanguarda científica adentra a imensidão da Bacia Amazônica. O núcleo de Coari nasce com a missão monumental de estruturar a espinha dorsal do Guardiãs das Águas na região mais biodiversa do planeta, cravando uma base institucional inabalável no seio da floresta.",
        impacto: "A construção de um legado. O estabelecimento desta ponte acadêmica transforma a juventude universitária local na primeira e mais formidável linha de defesa consciente contra o desmonte ambiental no Norte do país.",
        monitoramento: "Na fase primária de inteligência territorial, a unidade aplica metodologias qualitativas rígidas. As pesquisadoras entram em campo conduzindo entrevistas de alto impacto para mapear os complexos e delicados cenários socioambientais que cercam os afluentes ribeirinhos.",
        premios: "Ainda recém-formada, a unidade já atrai os olhares de pesquisadores sêniores, despontando como o pólo com o maior teto de engajamento e comunicação da nova fase de expansão do projeto.",
        equipe: "Constituída por um núcleo estudantil puro e voraz, dedicado integralmente ao mapeamento geográfico e institucional, preparando o terreno amazônico para ações científicas diretas.",
        acoes: "A diplomacia encontra a ciência. As alunas executam expedições intensas a polos educacionais e centros universitários, arregimentando mentes jovens para formar o exército científico que em breve conduzirá análises físico-químicas em toda a bacia."
    },
    {
        id: "cuiaba",
        nome: "Cuiabá",
        img1: "/FrontEnd/IMG/img1-Cuiaba.webp",
        img2: "/FrontEnd/IMG/img2-Cuiaba.webp",
        projetos: "No caldeirão climático de Mato Grosso, o núcleo coloca o Córrego do Moinho sob um microscópio científico e social. Eles cruzam laudos agressivos da qualidade química das águas com as angústias reais e as demandas negligenciadas da população que sobrevive às suas margens.",
        impacto: "A quebra do isolamento estudantil. A imersão dessas jovens nos corredores de excelência da Universidade Federal de Mato Grosso (UFMT) injeta um rigor acadêmico assustador em suas pesquisas, forjando líderes ambientais implacáveis e altamente qualificadas.",
        monitoramento: "Um estudo de duas frentes. De um lado, a leitura fria e exata da degradação química da água. Do outro, a coleta metódica do pulso social através de investigações comunitárias densas.",
        premios: "Coroadas no meio acadêmico pelo brilhantismo em unir métodos duros de laboratório quantitativo com a sensibilidade complexa da pesquisa etnográfica e social.",
        equipe: "Especialistas focadas: Ana Júlia domina os registros probatórios audiovisuais; Evelin e Maria Jullya avançam na coleta investigativa de campo; enquanto Ayulme e Daieny destrincham e tratam os dados cruciais extraídos.",
        acoes: "A verdade revelada em luz e som. Produção de séries fotográficas incisivas, entrevistas documentais brutas e uma linha dura de campanhas voltadas à mitigação imediata das chagas abertas no bioma do Pantanal."
    },
    {
        id: "agudos",
        nome: "Agudos do Sul",
        img1: "/FrontEnd/IMG/img1-Aguados.jpg",
        img2: "/FrontEnd/IMG/img2-Aguados.jpg",
        projetos: "O início de uma nova era científica no Sul. A unidade encontra-se em fase de planejamento tático intenso, definindo os protocolos de choque e as metodologias de análise química que serão lançadas sobre os recursos hídricos do município paranaense.",
        impacto: "A ascensão rápida ao poder intelectual. O treinamento emergencial capacita jovens estudantes a assumirem o protagonismo e o domínio de relatórios de impacto ambiental que, tradicionalmente, estariam anos distantes de sua realidade escolar.",
        monitoramento: "Laboratórios em estado de ignição. A fase atual foca no rigor do treinamento de reagentes e no planejamento paramétrico para a escolha metódica das bacias da região sul que serão submetidas a controle permanente.",
        premios: "Unidade tática em estado de consolidação e refinamento metodológico acelerado.",
        equipe: "Uma tropa de elite em formação, composta por novas recrutas de pesquisa moldadas diariamente sob o olhar clínico e exigente dos pesquisadores coordenadores.",
        acoes: "Imersão total. As jovens passam por simulações em laboratório e reuniões de inteligência para traçar um plano de dominação educacional voltado às características climáticas rigorosas e únicas do Paraná."
    },
    {
        id: "manaus",
        nome: "Manaus",
        img1: "/FrontEnd/IMG/img1-Manaus.jpg",
        img2: "/FrontEnd/IMG/img2-Manaus.webp",
        projetos: "A colossal capital da Amazônia acorda para a ciência do Guardiãs das Águas. O ano de 2026 marca a integração metropolitana ao projeto, focada em rastrear os estopins e os responsáveis pelas crescentes agressões contra a grandiosa malha fluvial manauara.",
        impacto: "O domínio do gigante do Norte. O desenvolvimento das frentes de mapeamento no epicentro da floresta lança um recado claro de que os abusos ambientais na maior bacia do mundo não passarão mais invisíveis às lentes científicas das novas gerações.",
        monitoramento: "A construção de um cerco institucional. Estabelecimento de alianças táticas com autarquias estaduais e o mapeamento digital rigoroso das coordenadas onde a hidrologia local será testada até o limite.",
        premios: "Aclamado preventivamente como o polo de expansão acadêmica de maior gravidade e potencial prospectivo em todo o hemisfério norte brasileiro.",
        equipe: "As futuras lideranças de Manaus. Um bloco denso de estudantes e conselheiros acadêmicos concentrados na arquitetura estratégica e política da unidade.",
        acoes: "Guerra de articulação. Rodadas severas de reuniões institucionais moldam o grande plano tático de 2026, com foco obsessivo em utilizar a educação ambiental como principal arma para combater a crise hídrica que ameaça sufocar o coração da Amazônia."
    },
    {
        id: "riogrande",
        nome: "Rio Grande do Sul",
        img1: "/FrontEnd/IMG/img1-RioSul.jpg",
        img2: "/FrontEnd/IMG/img2-RioSul.webp",
        projetos: "A era do Big Data aplicada à sobrevivência. O núcleo gaúcho utiliza artilharia pesada através de Geotecnologias (QGIS) de alta complexidade para cruzar vulnerabilidades socioeconômicas brutas com as incidências geográficas de doenças letais de veiculação hídrica.",
        impacto: "O fim do monopólio da informação. Ao traduzir bancos de dados públicos inacessíveis e decodificá-los em mapas de choque e gráficos transparentes, a unidade arranca o conhecimento dos gabinetes e entrega o poder de cobrança nas mãos da população.",
        monitoramento: "Visão orbital. Executam análises espaciais de larga escala territorial, impondo um georreferenciamento impiedoso de sítios de amostragem hídrica distribuídos estrategicamente por toda a malha do município.",
        premios: "Pioneirismo tecnológico avassalador. Reverenciada por ser a primeira unidade a estruturar e lançar Dashboards digitais arquitetônicos aplicados à biopolítica e ecologia no extremo sul do Brasil.",
        equipe: "A inteligência cibernética do projeto. Supervisionadas pelas mentes rigorosas da Profa. Carolina Larrosa e Paula Ramires, operam sete analistas táticas de dados geoambientais (Dyullia, Isabelli, Lauren, Samara, Sophia, Stefany e Thiely).",
        acoes: "A revolução através da tela. Alfabetização tecnológica forçada das massas, disponibilização de painéis interativos em tempo real e a pressão calculada da inteligência de dados sobre as tomadas de decisão do governo na área da saúde pública."
    }

];

document.getElementById('unidades-render').innerHTML = unidadesParaGerar
    .map(dados => criarUnidade(dados)).join('');

function mostrarCidade(id) {

    document.querySelectorAll('.cidade').forEach(sec => sec.classList.add('hidden'));
    const target = document.getElementById(id);

    if(target) {

        target.classList.remove('hidden');
        target.scrollTo(0,0);

    }

    document.body.style.overflow = "hidden";

}

function fecharCidade() {

    document.querySelectorAll('.cidade').forEach(sec => sec.classList.add('hidden'));
    document.body.style.overflow = "auto";

}

function toggleInfo(id, tipo) {

    const box = document.getElementById("info-" + id);
    const cidade = unidadesParaGerar.find(u => u.id === id);

    if (!cidade) return;

    let conteudo = "";

    if (tipo === "premios") {

        conteudo = `
            <div class="conteudo-info">

                <h3>🏆 O Reconhecimento</h3>

                <p>${cidade.premios || "O rigor científico desta unidade encontra-se atualmente em fase de documentação estrutural."}</p>

            </div>
        `;
    }

    else if (tipo === "equipe") {

        conteudo = `

            <div class="conteudo-info">

                <h3>👥 A Linha de Frente</h3>

                <p>${cidade.equipe || "Tropa de pesquisadoras em fase de alocação tática no núcleo regional."}</p>

            </div>
        `;
    }

    else if (tipo === "acoes") {

        conteudo = `

            <div class="conteudo-info">

                <h3>📢 Mobilização e Impacto Real</h3>

                <p>${cidade.acoes || "Planejamento estratégico de campo em fase final de aprovação institucional."}</p>

            </div>

        `;
    }

    // FECHA OUTROS

    document.querySelectorAll(".info-extra").forEach(info => {

        if (info !== box) {

            info.classList.add("hidden");

        }

    });

    // MOSTRA

    box.innerHTML = conteudo;

    box.classList.remove("hidden");

    // REMOVE EVENTOS ANTIGOS

    const novoBox = box.cloneNode(true);

    box.parentNode.replaceChild(novoBox, box);

    // FECHAR CLICANDO FORA
    
    novoBox.addEventListener("click", function(e){

        if(e.target === novoBox){

            novoBox.classList.add("hidden");
        }
    });
}
