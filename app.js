// =========================================================================
// RCO DIGITAL - ARQUITETURA DE SISTEMA E BASE DE DADOS LOCAL (COMPLETO)
// =========================================================================

const CHAVE_DB = 'rco_db_v5';

// 1. ESTRUTURA PADRÃO DO BANCO DE DADOS (Com todas as matérias e escola atualizada)
const defaultDB = {
    escola: { nome: "Colégio Estadual Moasyr Júlio Silvestri", inep: "41029384", cidade: "Guarapuava", uf: "PR", diretor: "Luis", pedagogo: "Ana Maria", anoLetivo: "2026" },
    usuarios: [
        { cpf: "admin", senha: "123", nome: "Luis Miguel", cargo: "diretor" },
        { cpf: "luis123", senha: "123", nome: "Anderson Silva", cargo: "diretor" },
        { cpf: "sec", senha: "123", nome: "Mariana Costa", cargo: "secretario" },
        { cpf: "prof1", senha: "123", nome: "Carlos Silva (Matemática)", cargo: "professor", materia: "matematica" },
        { cpf: "prof2", senha: "123", nome: "Kamilly Gabriely (Português)", cargo: "professor", materia: "portugues" },
        { cpf: "prof3", senha: "123", nome: "Marcos Lima (Ciências)", cargo: "professor", materia: "ciencias" },
        { cpf: "prof4", senha: "123", nome: "Juliana Mendes (História)", cargo: "professor", materia: "historia" },
        { cpf: "prof5", senha: "123", nome: "Roberto Alves (Geografia)", cargo: "professor", materia: "geografia" },
        { cpf: "prof6", senha: "123", nome: "Aline Souza (Artes)", cargo: "professor", materia: "artes" },
        { cpf: "prof7", senha: "123", nome: "Bruno Ramos (Educação Física)", cargo: "professor", materia: "educacaofisica" },
        { cpf: "prof8", senha: "123", nome: "Camila Ribeiro (Ensino Religioso)", cargo: "professor", materia: "ensinoreligioso" }
    ],
    bncc: {
        matematica: [
            { id: "EF06MA01", descricao: "Sistemas de numeração e evolução histórica: Números primos e compostos." },
            { id: "EF06MA02", descricao: "Frações: Significados (parte/todo, quociente), equivalência, comparação; adição e subtração." },
            { id: "EF07MA03", descricao: "Números inteiros: Usos, ordenação, associação com pontos da reta numérica e operações." },
            { id: "EF08MA06", descricao: "Álgebra: Resolução e elaboração de problemas usando equações lineares do 1º grau." },
            { id: "EF09MA02", descricao: "Números reais: Notação científica, potenciação, radiciação e propriedades." }
        ],
        portugues: [
            { id: "EF06LP01", descricao: "Leitura de textos jornalísticos e argumentativos: Diferença entre fato e opinião." },
            { id: "EF06LP04", descricao: "Sintaxe: Analisar a estrutura de orações (sujeito, predicado) em textos diversos." },
            { id: "EF07LP02", descricao: "Produção de textos: Construção de artigos de opinião, crônicas e ensaios críticos." },
            { id: "EF08LP05", descricao: "Gramática: Uso dos modos verbais (indicativo, subjuntivo e imperativo) na coesão textual." },
            { id: "EF09LP08", descricao: "Morfossintaxe: Identificar e analisar processos de formação de palavras por derivação e composição." }
        ],
        ciencias: [
            { id: "EF06CI04", descricao: "Célula como unidade da vida: Estrutura celular, tecidos e sistemas do corpo humano." },
            { id: "EF07CI02", descricao: "Placas tectônicas: Deriva continental, terremotos, vulcanismo e estrutura da Terra." },
            { id: "EF08CI01", descricao: "Mecanismos de transmissão da vida: Estrutura do DNA, genes e hereditariedade." },
            { id: "EF09CI03", descricao: "Mesa dos elementos químicos: Evolução dos modelos atômicos e reações químicas do cotidiano." }
        ],
        historia: [
            { id: "EF06HI03", descricao: "Antiguidade Clássica: Grécia e Roma antiga (política, cultura e sociedade)." },
            { id: "EF07HI05", descricao: "Idade Média e Renascimento: Feudalismo, expansão marítima e transformações culturais." },
            { id: "EF08HI08", descricao: "Revolução Industrial e Iluminismo: Impactos socioeconômicos e o nascimento do capitalismo." },
            { id: "EF09HI01", descricao: "República no Brasil: Da Proclamação da República à Era Vargas e Ditadura Militar." }
        ],
        geografia: [
            { id: "EF06GE01", descricao: "Espaço geográfico: Relações entre sociedade e natureza, paisagem, lugar e territory." },
            { id: "EF07GE04", descricao: "Formação territorial do Brasil: Fronteiras, diversidade regional e demografia brasileira." },
            { id: "EF08GE02", descricao: "Geopolítica mundial: Globalização, corporações internacionais e blocos econômicos." },
            { id: "EF09GE05", descricao: "Europa, Ásia e Oceania: Contrastes econômicos, geopolíticos, sociais e físicos destes continentes." }
        ],
        artes: [
            { id: "EF06AR01", descricao: "Artes visuais: Pesquisar, apreciar e analisar formas distintas das artes visuais tradicionais e contemporâneas." },
            { id: "EF07AR04", descricao: "Elementos da linguagem visual: Experimentar expressões artísticas como desenho, pintura, escultura e colagem." },
            { id: "EF08AR16", descricao: "Teatro: Explorar a materialidade da cena (figurino, iluminação, cenário e sonoplastia) em criações teatrais." },
            { id: "EF09AR24", descricao: "Música: Reconhecer e analisar diferentes estilos musicais, suas matrizes históricas e contextos sociais." }
        ],
        educacaofisica: [
            { id: "EF06EF01", descricao: "Jogos e brincadeiras: Experimentar, fruir e recriar jogos de matriz indígena e africana." },
            { id: "EF07EF06", descricao: "Dança: Praticar e recriar danças urbanas e de salão, valorizando a diversidade cultural." },
            { id: "EF08EF03", descricao: "Esportes de invasão: Elementos técnicos, táticos e estratégicos do Basquetebol, Handebol e Futsal." },
            { id: "EF09EF08", descricao: "Ginástica de conscientização corporal: Vivenciar práticas voltadas para a autoavaliação e bem-estar físico." }
        ],
        ensinoreligioso: [
            { id: "EF06ER01", descricao: "Tradições orientais e ocidentais: Reconhecer o papel do mito e de textos sagrados em diferentes culturas." },
            { id: "EF07ER02", descricao: "Lideranças e diversidade: Analisar o papel de líderes espirituais na estruturação de comunidades e sociedades." },
            { id: "EF08ER06", descricao: "Crenças e filosofias de vida: Discutir as diferentes percepções sobre a morte e o além-túmulo em variadas religiões." },
            { id: "EF09ER05", descricao: "Princípios éticos e valores: Investigar os conceitos de justiça, dignidade humana e paz propostos pelas tradições religiosas." }
        ]
    },
    turmas: [],
    alunos: [],
    frequencias: [],
    diarios: [],
    notas: [],
    atas: [],
    planejamentos: [],
    logs: []
};

// 2. INICIALIZAÇÃO DA BASE DE DADOS (LocalStorage)
if (!localStorage.getItem(CHAVE_DB)) {
    localStorage.setItem(CHAVE_DB, JSON.stringify(defaultDB));
}

// Carrega os dados salvos para a memória interna do script
let db = JSON.parse(localStorage.getItem(CHAVE_DB));

// Garante integridade estrutural das tabelas internas
db.turmas = db.turmas || [];
db.alunos = db.alunos || [];
db.frequencias = db.frequencias || [];
db.diarios = db.diarios || [];
db.notas = db.notas || [];
db.atas = db.atas || [];
db.planejamentos = db.planejamentos || [];
db.logs = db.logs || [];

// 3. FUNÇÕES DE GRAVAÇÃO E CONTROLE DE LOGS
function salvarDB() {
    localStorage.setItem(CHAVE_DB, JSON.stringify(db));
}

function registrarLog(acao) {
    const usuarioLogado = JSON.parse(sessionStorage.getItem('rco_sessao')) || { nome: "Sistema Local" };
    const agora = new Date();
    db.logs.push({
        usuario: usuarioLogado.nome,
        data: agora.toLocaleDateString('pt-BR'),
        hora: agora.toLocaleTimeString('pt-BR'),
        acao: acao
    });
    salvarDB();
}

// 4. SEGURANÇA E VALIDAÇÃO DE ACESSO
function protegerPagina() {
    const sessao = sessionStorage.getItem('rco_sessao');
    if (!sessao) {
        window.location.href = 'login.html';
        return null;
    }
    return JSON.parse(sessao);
}

function fazerLogout() {
    sessionStorage.removeItem('rco_sessao');
    window.location.href = 'login.html';
}

// 5. GERAÇÃO DINÂMICA DO MENU LATERAL (Conforme Permissões)
function renderizerMenuLateral(user) {
    const menu = document.getElementById('menu-lateral-links');
    if (!menu || !user) return;

    let links = `<li><a href="dashboard.html"><i class="fa-solid fa-chart-line"></i> Painel Inicial</a></li>`;

    // Módulos Administrativos (Direção, Pedagogia e Secretaria)
    if (user.cargo === 'diretor' || user.cargo === 'pedagogo' || user.cargo === 'secretario') {
        links += `
            <li><a href="escola.html"><i class="fa-solid fa-building-columns"></i> Dados da Escola</a></li>
            <li><a href="turmas.html"><i class="fa-solid fa-chalkboard"></i> Configurar Turmas</a></li>
            <li><a href="alunos.html"><i class="fa-solid fa-graduation-cap"></i> Matrícula Alunos</a></li>
        `;
    }

    // Módulos Comuns / Pedagógicos
    links += `
        <li><a href="diario.html"><i class="fa-solid fa-book-open"></i> Frequência e Diário</a></li>
        <li><a href="notas.html"><i class="fa-solid fa-star"></i> Notas e Avaliações</a></li>
        <li><a href="atas.html"><i class="fa-solid fa-book-bookmark"></i> Livro de Ocorrências / ATA</a></li>
        <li><a href="planejamento.html"><i class="fa-solid fa-file-pen"></i> Planejamento BNCC</a></li>
        <li><a href="boletim.html"><i class="fa-solid fa-print"></i> Emitir Boletins</a></li>
    `;

    // Painel de Auditoria Crítica (Exclusivo da Direção Geral)
    if (user.cargo === 'diretor') {
        links += `<li><a href="seguranca.html"><i class="fa-solid fa-shield-halved"></i> Auditoria e Backup</a></li>`;
    }

    menu.innerHTML = links;

    // Vincula dados de exibição do usuário ativo no painel lateral
    const usrNome = document.getElementById('usr-nome');
    const usrCargo = document.getElementById('usr-cargo');
    if (usrNome) usrNome.innerText = user.nome;
    if (usrCargo) usrCargo.innerText = user.cargo.toUpperCase();
}

// 6. CONTROLADOR DE TRAVA POR MATÉRIA (Exclusivo para Professores)
function travarMateriaProfessor(user, selectId) {
    const select = document.getElementById(selectId);
    if (!select || !user) return;

    if (user.cargo === 'professor' && user.materia) {
        select.value = user.materia;
        select.disabled = true;
    }
}