
const profiles=[
{name:"Inocente",traits:["Otimismo","Simplicidade","Esperança"],description:"Você tende a buscar leveza, confiança e possibilidades positivas. Valoriza a autenticidade e acredita que a vida pode ser mais simples.",strength:"Enxerga oportunidades, transmite confiança e acolhe sem complicar.",challenge:"Reconhecer dificuldades sem perder o otimismo."},
{name:"Explorador",traits:["Liberdade","Curiosidade","Autonomia"],description:"Você tende a buscar liberdade e experiências novas. Prefere descobrir seu próprio caminho a seguir roteiros impostos.",strength:"Adaptabilidade, independência e coragem para experimentar.",challenge:"Encontrar equilíbrio entre novidade, compromisso e constância."},
{name:"Sábio",traits:["Conhecimento","Clareza","Reflexão"],description:"Você tende a buscar compreensão, verdade e conhecimento. Valoriza boas perguntas, evidências e decisões fundamentadas.",strength:"Análise, discernimento e aprendizado contínuo.",challenge:"Não deixar a análise excessiva impedir decisões."},
{name:"Herói",traits:["Coragem","Disciplina","Superação"],description:"Você tende a se motivar por desafios, evolução e conquistas. Acredita na capacidade de superar obstáculos com esforço.",strength:"Persistência, iniciativa e foco em objetivos.",challenge:"Aceitar limites e reconhecer que descansar também faz parte do progresso."},
{name:"Rebelde",traits:["Independência","Mudança","Ousadia"],description:"Você tende a questionar regras e padrões que considera injustos ou ultrapassados. Busca transformar o que não faz sentido.",strength:"Pensamento independente e disposição para provocar mudanças.",challenge:"Distinguir questionamentos construtivos de oposição por si só."},
{name:"Mago",traits:["Transformação","Visão","Possibilidades"],description:"Você tende a imaginar novas possibilidades e conectar ideias para provocar mudanças significativas.",strength:"Visão estratégica, inovação e capacidade de inspirar.",challenge:"Converter grandes visões em ações realistas."},
{name:"Cara Comum",traits:["Pertencimento","Igualdade","Conexão"],description:"Você tende a valorizar relações genuínas, cooperação e a sensação de fazer parte de algo.",strength:"Empatia, colaboração e facilidade de criar vínculos.",challenge:"Preservar sua individualidade mesmo quando deseja pertencer."},
{name:"Amante",traits:["Afeto","Sensibilidade","Beleza"],description:"Você tende a buscar relações profundas, beleza e experiências emocionalmente significativas.",strength:"Sensibilidade, dedicação e atenção ao que torna os vínculos especiais.",challenge:"Manter autonomia emocional e limites saudáveis."},
{name:"Bobo da Corte",traits:["Humor","Espontaneidade","Leveza"],description:"Você tende a valorizar o presente, o humor e a alegria. Encontra formas de tornar experiências mais leves.",strength:"Criatividade espontânea, carisma e capacidade de aliviar tensões.",challenge:"Dar espaço às emoções e responsabilidades difíceis."},
{name:"Cuidador",traits:["Generosidade","Proteção","Empatia"],description:"Você tende a se realizar ao apoiar pessoas e contribuir para seu bem-estar. Valoriza cuidado, responsabilidade e solidariedade.",strength:"Compaixão, escuta e disposição para ajudar.",challenge:"Cuidar também das próprias necessidades e respeitar seus limites."},
{name:"Criador",traits:["Originalidade","Expressão","Imaginação"],description:"Você tende a se motivar por criar, expressar ideias e dar forma a algo que tenha sua identidade.",strength:"Imaginação, senso estético e capacidade de materializar ideias.",challenge:"Aceitar imperfeições e concluir projetos sem buscar perfeição absoluta."},
{name:"Governante",traits:["Liderança","Organização","Responsabilidade"],description:"Você tende a buscar organização, liderança e estabilidade. Gosta de estabelecer direções claras e assumir responsabilidades.",strength:"Planejamento, coordenação e capacidade de estruturar decisões.",challenge:"Compartilhar controle e lidar com imprevistos com flexibilidade."}
];
const questions=[
[2,"Antes de tomar uma decisão importante, gosto de entender os fatos e as causas."],
[7,"Sinto que a vida ganha sentido quando construo relações profundas."],
[3,"Desafios difíceis costumam me motivar a ir além do que imaginava."],
[10,"Sinto satisfação ao transformar uma ideia original em algo concreto."],
[0,"Mesmo em situações difíceis, costumo procurar o lado positivo."],
[11,"Gosto de organizar as coisas e estabelecer uma direção clara para um grupo."],
[6,"Valorizo estar em ambientes onde todos se sintam incluídos."],
[1,"Ter liberdade para descobrir novos caminhos é importante para mim."],
[9,"Costumo perceber quando alguém precisa de apoio e procuro ajudar."],
[4,"Questiono regras que parecem não fazer mais sentido."],
[8,"Procuro trazer humor e leveza às situações do dia a dia."],
[5,"Tenho facilidade em imaginar como uma situação poderia ser completamente transformada."],
[1,"Prefiro experimentar algo desconhecido a repetir sempre a mesma rotina."],
[9,"Sinto satisfação quando consigo contribuir para o bem-estar de outra pessoa."],
[5,"Gosto de conectar ideias diferentes para encontrar possibilidades inesperadas."],
[7,"Dou grande importância à beleza, à intimidade e aos detalhes afetivos."],
[11,"Sinto-me confortável assumindo responsabilidades e coordenando decisões."],
[0,"Busco uma vida autêntica, simples e guiada pela esperança."],
[4,"Tenho vontade de mudar padrões quando eles limitam a liberdade das pessoas."],
[10,"Preciso de espaço para expressar minhas ideias e criar à minha maneira."],
[8,"Aproveitar o momento e rir faz parte do que considero uma vida boa."],
[6,"Prefiro relações sem hierarquias rígidas, baseadas em respeito e proximidade."],
[3,"Persisto diante de obstáculos quando acredito que um objetivo vale a pena."],
[2,"Aprender e compreender o mundo me traz uma sensação de realização."]
];
const options=["Discordo totalmente","Discordo parcialmente","Nem concordo, nem discordo","Concordo parcialmente","Concordo totalmente"];
const domains=["Lógica","Numérico","Verbal","Espacial"];
const puzzles=[
{domain:0,q:"Qual forma completa a sequência?",hint:"Observe o ciclo das figuras.",visual:{type:"shapes",items:["circle","triangle","diamond","circle","triangle","?"]},options:["Círculo","Triângulo","Quadrado","Losango"],correct:3,explain:"O ciclo é círculo, triângulo, losango. Ele se repete; portanto, a próxima figura é um losango."},
{domain:1,q:"Qual número vem a seguir?",hint:"Encontre a operação que se repete.",visual:{type:"sequence",items:[3,7,15,31,"?"]},options:["47","63","62","64"],correct:1,explain:"Cada termo é o anterior multiplicado por 2, mais 1. 31 × 2 + 1 = 63."},
{domain:2,q:"Mapa está para lugar assim como receita está para…",hint:"Escolha a relação de orientação mais equivalente.",options:["Panela","Comida","Cozinheiro","Mercado"],correct:1,explain:"O mapa orienta a chegada a um lugar; a receita orienta o preparo de uma comida."},
{domain:3,q:"Como a figura fica após girar 90° no sentido horário?",hint:"Imagine uma rotação de um quarto de volta, sem espelhar.",visual:{type:"grid",cells:[0,3,6,7],label:"Figura original",action:"90° horário"},gridOptions:[[0,1,2,3],[0,3,6,7],[2,5,7,8],[0,1,2,5]],correct:0,explain:"Cada célula (linha, coluna) passa a (coluna, 2 − linha). A coluna esquerda vira a linha superior e a célula inferior central vira a célula central esquerda."},
{domain:0,q:"Organize as pessoas da mais baixa à mais alta.",hint:"Ana é mais alta que Bia. Caio é mais alto que Ana. Davi é mais baixo que Bia.",type:"order",items:["Ana","Bia","Caio","Davi"],correctOrder:["Davi","Bia","Ana","Caio"],explain:"As relações dadas implicam Davi < Bia < Ana < Caio."},
{domain:1,q:"Encontre o próximo termo.",hint:"Observe como os intervalos mudam.",visual:{type:"sequence",items:[2,6,12,20,30,"?"]},options:["36","40","42","44"],correct:2,explain:"Os aumentos são +4, +6, +8, +10; o próximo é +12. 30 + 12 = 42."},
{domain:2,q:"Qual palavra não pertence ao grupo?",hint:"Encontre a que tem uma relação semântica diferente.",options:["Breve","Efêmero","Duradouro","Passageiro"],correct:2,explain:"Breve, efêmero e passageiro descrevem curta duração; duradouro expressa o contrário."},
{domain:3,q:"Complete a matriz de pontos.",hint:"Em cada linha, a última célula combina os pontos das duas primeiras.",visual:{type:"matrix",items:[1,2,3,2,1,3,2,3,"?"]},options:["4 pontos","5 pontos","6 pontos","3 pontos"],correct:1,explain:"A terceira célula soma os pontos das duas primeiras: 2 + 3 = 5."},
{domain:0,q:"Todos os lumis são navis. Alguns navis são toris. O que é necessariamente verdadeiro?",hint:"Use apenas as informações dadas; os nomes são fictícios.",options:["Todos os toris são lumis.","Alguns lumis são toris.","Todos os lumis são navis.","Nenhum lumi é tori."],correct:2,explain:"A primeira premissa é necessariamente verdadeira. A segunda não informa se há sobreposição entre lumis e toris."},
{domain:1,q:"Três máquinas fazem três peças em três minutos. Quanto tempo seis máquinas levam para fazer seis peças?",hint:"Considere máquinas idênticas, operando ao mesmo tempo.",options:["1,5 minuto","3 minutos","6 minutos","9 minutos"],correct:1,explain:"Cada máquina produz uma peça em três minutos. Seis máquinas produzem seis peças no mesmo intervalo."},
{domain:2,q:"Termômetro está para temperatura assim como balança está para…",hint:"Identifique a grandeza medida pelo instrumento.",options:["Altura","Volume","Tempo","Massa"],correct:3,explain:"O termômetro mede temperatura; a balança é usada para medir massa."},
{domain:3,q:"Qual figura é o reflexo horizontal da original?",hint:"Espelhe da esquerda para a direita, como em um espelho vertical.",visual:{type:"grid",cells:[0,3,4,7],label:"Figura original",action:"Espelho esquerda–direita"},gridOptions:[[0,1,4,7],[0,3,4,7],[2,4,5,7],[1,3,4,6]],correct:2,explain:"O espelho troca as colunas 0 e 2, mantendo a coluna central. As células resultantes são topo direito, centro, meio direito e inferior central."},
{domain:0,q:"Se o sinal está verde, o portão abre. O portão não abriu. Pela regra, o que concluímos?",hint:"Considere essa regra sempre válida, sem falhas ou exceções.",options:["O sinal estava verde.","O portão está quebrado.","O sinal não estava verde.","Não havia sinal."],correct:2,explain:"Se verde implica abrir, não abrir implica que o sinal não estava verde. Isso não determina sua cor ou se existia."},
{domain:1,q:"Um produto custa R$ 200. O preço sobe 25% e depois cai 20%. Qual é o preço final?",hint:"Aplique os percentuais na ordem indicada.",visual:{type:"sequence",items:["200","+25%","−20%","?"]},options:["R$ 200","R$ 205","R$ 210","R$ 195"],correct:0,explain:"200 × 1,25 = 250; 250 × 0,80 = 200."},
{domain:2,q:"Escolha a relação equivalente: capítulo está para livro assim como cena está para…",hint:"Procure a relação entre uma parte e o todo que a contém.",options:["Ator","Palco","Câmera","Filme"],correct:3,explain:"O capítulo é parte do livro, assim como uma cena é parte de um filme."},
{domain:3,q:"Qual figura é a original girada 180°?",hint:"Faça mentalmente duas rotações de 90°; não espelhe.",visual:{type:"grid",cells:[0,1,4,6],label:"Figura original",action:"180°"},gridOptions:[[0,1,4,6],[2,4,7,8],[0,4,6,7],[1,2,4,8]],correct:1,explain:"A rotação de 180° envia cada célula para a posição oposta: 0→8, 1→7, 4→4, 6→2."}
];
const N=puzzles.length,M=questions.length,T=N+M;
let cognitive=Array(N).fill(null),archetypes=Array(M).fill(null),index=0,orderDraft=[],lastIndex=-1;
const by=id=>document.getElementById(id);
const shapeNames={circle:"círculo",triangle:"triângulo",diamond:"losango"};
function gridHTML(cells){return '<div class="gridset" aria-hidden="true">'+Array.from({length:9},(_,i)=>'<span class="pixel '+(cells.includes(i)?'on':'')+'"></span>').join('')+'</div>'}
function gridLabel(cells){return cells.map(i=>['superior','central','inferior'][Math.floor(i/3)]+' '+['esquerda','centro','direita'][i%3]).join(', ')}
function answered(){return cognitive.filter(v=>v!==null).length+archetypes.filter(v=>v!==null).length}
function getSelection(){return index<N?cognitive[index]:archetypes[index-N]}
function setSelection(v){if(index<N)cognitive[index]=v;else archetypes[index-N]=v}
function showVisual(p){
 const v=by("visual");v.hidden=!p.visual&&p.type!=="order";v.innerHTML="";
 if(p.type==="order"){v.innerHTML='<div class="ordertray" aria-label="Ordem escolhida">'+Array.from({length:4},(_,i)=>'<span class="order-slot '+(orderDraft[i]?'filled':'')+'">'+(orderDraft[i]||"Vazio")+'</span>').join('')+'</div>';return}
 if(!p.visual)return;const t=p.visual;
 if(t.type==="sequence"||t.type==="shapes"){v.innerHTML='<div class="sequence" aria-label="'+t.items.map(x=>shapeNames[x]||x).join(', ')+'">'+t.items.map((x,i)=>'<span class="tile '+(x==="?"?"missing":"")+'" style="--i:'+i+'">'+(t.type==="shapes"&&x!=="?"?'<i class="shape '+x+'" aria-hidden="true"></i>':x)+'</span>').join('')+'</div>'}
 if(t.type==="grid")v.innerHTML='<div class="grid-demo"><div><small>'+t.label+'</small><div role="img" aria-label="Células preenchidas: '+gridLabel(t.cells)+'">'+gridHTML(t.cells)+'</div></div><span class="rotate-mark">'+t.action+'</span><div><small>Resultado</small><div class="tile missing">?</div></div></div>';
 if(t.type==="matrix")v.innerHTML='<div class="dotmatrix" role="img" aria-label="Matriz de pontos, linhas: 1, 2, 3; 2, 1, 3; 2, 3, vazio">'+t.items.map(n=>n==="?"?'<div class="dotcell unknown">?</div>':'<div class="dotcell">'+Array.from({length:n},()=>'<i></i>').join('')+'</div>').join('')+'</div>';
}
function updateProgress(){
 const done=answered(),moduleIndex=index<N?index:index-N,len=index<N?N:M;
 by("position").textContent=(moduleIndex+1)+" de "+len+" neste módulo";by("percent").textContent=Math.round(done/T*100)+"% total";by("progress").style.width=done/T*100+"%";document.querySelector(".bar").setAttribute("aria-valuenow",done);
 by("phase1").className="phase "+(index<N?"active":"done");by("phase2").className="phase "+(index>=N?"active":"");
 by("prev").disabled=index===0;by("next").disabled=getSelection()===null;by("next").textContent=index===T-1?"Ver resultados":index===N-1?"Ir para arquétipos":"Próxima";
}
function render(focus=false){
 const isCog=index<N,p=isCog?puzzles[index]:null,area=by("questionArea"),ans=by("answers");
 if(lastIndex!==index){orderDraft=p?.type==="order"&&Array.isArray(getSelection())?[...getSelection()]:[];area.classList.remove("animate");void area.offsetWidth;area.classList.add("animate");lastIndex=index}
 by("tag").textContent=isCog?domains[p.domain]:"Sobre você";by("question").textContent=isCog?p.q:questions[index-N][1];by("hint").textContent=isCog?p.hint:"Escolha o quanto esta afirmação descreve você.";by("testNote").textContent=isCog?"Sem cronômetro. Raciocine no seu ritmo — as explicações aparecem só após o teste.":"Responda de acordo com quem você é hoje, não com quem gostaria de ser.";
 showVisual(p||{});ans.replaceChildren();ans.className="answers"+(isCog&&p.gridOptions?" grid visual-choices":"");ans.setAttribute("role",p?.type==="order"?"group":"radiogroup");
 if(p?.type==="order"){
  const row=document.createElement("div");row.className="order-options";p.items.forEach(name=>{const b=document.createElement("button");b.type="button";b.textContent=name;b.disabled=orderDraft.includes(name);b.onclick=()=>{orderDraft.push(name);setSelection(orderDraft.length===4?[...orderDraft]:null);render();(by("answers").querySelector(".order-options button:not(:disabled)")||by("next")).focus()};row.append(b)});ans.append(row);
  const controls=document.createElement("div");controls.className="order-actions";[["Desfazer",()=>orderDraft.pop()],["Limpar",()=>{orderDraft=[]}]].forEach(([label,fn])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.disabled=!orderDraft.length;b.onclick=()=>{fn();setSelection(null);render();by("answers").querySelector(".order-options button:not(:disabled)")?.focus()};controls.append(b)});ans.append(controls)
 }else{
  const opts=isCog?(p.gridOptions||p.options):options,selected=getSelection();
  opts.forEach((item,value)=>{const b=document.createElement("button");b.type="button";b.className="choice"+(selected===value?" active":"")+(p?.gridOptions?" grid-choice":"");b.setAttribute("role","radio");b.setAttribute("aria-checked",selected===value);b.tabIndex=selected===value||selected===null&&value===0?0:-1;
  b.innerHTML='<span class="radio" aria-hidden="true"></span>'+(p?.gridOptions?gridHTML(item):'<span>'+item+'</span>');
  if(p?.gridOptions)b.setAttribute("aria-label","Opção "+(value+1)+": "+gridLabel(item));
  const choose=v=>{setSelection(v);render();by("answers").children[v].focus()};b.onclick=()=>choose(value);b.onkeydown=e=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)){e.preventDefault();choose((value+(["ArrowRight","ArrowDown"].includes(e.key)?1:opts.length-1))%opts.length)}};ans.append(b)})
 }
 updateProgress();if(focus){by("question").focus({preventScroll:true});by("quiz").scrollIntoView({behavior:"smooth",block:"nearest"})}
}
function isCorrect(p,v){return p.type==="order"?Array.isArray(v)&&p.correctOrder.every((s,i)=>s===v[i]):v===p.correct}
function cognitiveScore(values){const byDomain=domains.map((name,i)=>({name,score:0,total:puzzles.filter(p=>p.domain===i).length}));puzzles.forEach((p,i)=>{if(isCorrect(p,values[i]))byDomain[p.domain].score++});return {total:byDomain.reduce((s,d)=>s+d.score,0),byDomain}}
function archetypeScore(values){const sums=Array(12).fill(0);questions.forEach(([p],i)=>sums[p]+=values[i]);return sums.map((s,i)=>({...profiles[i],score:Math.round(s/8*100)})).sort((a,b)=>b.score-a.score)}
const barHTML=(label,value,display,top=false)=>'<div class="rank '+(top?'toprank':'')+'"><div class="label"><span>'+label+'</span><span>'+display+'</span></div><div class="meter" role="meter" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+value+'"><i style="width:'+value+'%"></i></div></div>';
function showResult(){
 if(answered()!==T)return;const c=cognitiveScore(cognitive),ranked=archetypeScore(archetypes),tops=ranked.filter(p=>p.score===ranked[0].score),p=tops[0],single=tops.length===1;
 const name=tops.length===12?"Sem predominância":single?p.name:tops.length>3?"Múltiplas afinidades":tops.map(x=>x.name).join(" · ");
 const desc=single?p.description:tops.length===12?"As respostas não diferenciaram os 12 perfis.":"Os perfis de maior afinidade ficaram empatados; não há um único perfil predominante.";
 by("result").innerHTML='<div class="result-banner"><h2 id="resultTitle" tabindex="-1">Seu mapa de resultados</h2><p>Você concluiu os dois módulos. Veja o desempenho cognitivo e as tendências de personalidade separadamente.</p></div><div class="summary"><div class="summary-card"><h3>Raciocínio — simulação de QI</h3><div class="score-number">'+c.total+'/'+N+'</div><p>'+Math.round(c.total/N*100)+'% de acertos nos desafios deste teste. Não é uma pontuação de QI.</p></div><div class="summary-card"><h3>Arquétipo predominante</h3><div class="score-number name">'+name+'</div><p>'+(single?p.score+'% de afinidade':tops.length===12?'Todos os perfis empatados':tops.length+' perfis empatados com '+p.score+'%')+'</p></div></div><div class="card scores"><h3>Desempenho cognitivo por habilidade</h3><p>Acertos por categoria. Não há comparação normativa com outras pessoas.</p>'+c.byDomain.map(d=>barHTML(d.name,d.score/d.total*100,d.score+'/'+d.total,true)).join("")+'<div class="review-list"><h3>Gabarito comentado</h3>'+puzzles.map((q,i)=>'<details><summary><span class="'+(isCorrect(q,cognitive[i])?'good':'wrong')+'">'+(isCorrect(q,cognitive[i])?'Acertou':'Errou')+'</span> · '+(i+1)+'. '+q.q+'</summary><p>'+q.explain+'</p></details>').join("")+'</div></div><div class="card scores"><h3>Seu perfil de arquétipos</h3><p>'+desc+'</p>'+(single?'<div class="traits">'+p.traits.map(t=>'<span>'+t+'</span>').join("")+'</div><div class="details"><div class="detail"><h4>Pontos fortes</h4><p>'+p.strength+'</p></div><div class="detail"><h4>Ponto de desenvolvimento</h4><p>'+p.challenge+'</p></div></div>':tops.length<12?'<div class="details">'+tops.map(t=>'<div class="detail"><h4>'+t.name+'</h4><p>'+t.description+'</p></div>').join("")+'</div>':'')+'<h3 style="margin-top:22px">Afinidade com os 12 perfis</h3><p>Índices individuais de 0 a 100; não precisam somar 100.</p>'+ranked.map(r=>barHTML(r.name,r.score,r.score+"%",r.score===p.score)).join("")+'</div><div class="result-actions"><button class="btn secondary" id="review">Revisar respostas</button><button class="btn primary" id="restart">Refazer experiência</button></div><p class="disclaimer">Este questionário não foi validado psicometricamente. O resultado não representa QI, inteligência geral, diagnóstico ou classificação populacional.</p>';
 by("test").hidden=true;by("result").hidden=false;by("resultTitle").focus({preventScroll:true});by("result").scrollIntoView({behavior:"smooth"});
 by("review").onclick=()=>{by("result").hidden=true;by("test").hidden=false;index=0;lastIndex=-1;render(true)};
 by("restart").onclick=()=>{cognitive=Array(N).fill(null);archetypes=Array(M).fill(null);index=0;lastIndex=-1;by("result").hidden=true;by("test").hidden=false;render(true)}
}
by("start").onclick=()=>{by("intro").hidden=true;by("test").hidden=false;by("hero").classList.add("compact");render(true)};
by("prev").onclick=()=>{if(index>0){index--;render(true)}};by("next").onclick=()=>{if(getSelection()===null)return;if(index<T-1){index++;render(true)}else showResult()};

