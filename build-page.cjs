const fs = require('fs');
const path = require('path');
const base = 'C:/Users/cliente/Desktop/CAOS/facilita-lava-e-seca-inverter';
const product = 'C:/Users/cliente/Desktop/Simp. Costura Eletrônica';
fs.copyFileSync(path.join(base,'styles.css'),'styles.css');
fs.copyFileSync(path.join(base,'app.js'),'app.js');
fs.mkdirSync('assets/mockups',{recursive:true}); fs.mkdirSync('assets/vitrine',{recursive:true});
for (const [source,target] of [['Principal.png','principal.png'],['Principal + Bonus.png','principal-completo.png'],...Array.from({length:4},(_,i)=>[`Bonus ${i+1}.png`,`bonus-${i+1}.png`])]) fs.copyFileSync(path.join(product,'Mockups',source),path.join('assets/mockups',target));
for(const f of fs.readdirSync(path.join(product,'Vitrine'))) fs.copyFileSync(path.join(product,'Vitrine',f),path.join('assets/vitrine',f));
let html=fs.readFileSync(path.join(base,'index.html'),'utf8');
const replacements=[
['Guia técnico de consulta para diagnóstico de Lava e Seca Inverter em campo.','Atlas visual de consulta para diagnóstico de máquinas de costura eletrônicas.'],
['JÁ CONSERTA MÁQUINAS DE LAVAR CONVENCIONAIS, MAS <span>AINDA TRAVA QUANDO APARECE UMA LAVA E SECA INVERTER?</span>','JÁ CONSERTA MÁQUINAS DE COSTURA, MAS <span>TRAVA QUANDO APARECE UMA MÁQUINA ELETRÔNICA?</span>'],
['O Facilita Lava e Seca Inverter organiza autotestes, códigos, componentes, desmontagem e validação em rotas de diagnóstico. Você identifica o aparelho, preserva o alerta e segue a sequência de verificações no atendimento.','O Simplifica Costura Eletrônica reúne rotas por modelo, código, sintoma e componente. Identifique a máquina, consulte a primeira prova e acompanhe o próximo passo conforme o resultado encontrado.'],
['bomba, sensor, válvula, motor, aquecimento ou secagem','pedal, sensor, motor, solenoide ou chicote'],
['bomba, válvulas, motor, aquecimento e secagem','pedal, sensores, motor, solenoides e placa'],
['lavagem, drenagem, centrifugação, aquecimento e secagem','pedal, motor, corte de linha, sensores e painel'],
['etiqueta, tensão, painel, código e sintoma. A rota organiza autoteste, alimentação, sensores, válvulas, bomba, motor, aquecimento, secagem, chicotes e placa','etiqueta, painel, código e sintoma. A rota organiza menus de serviço, alimentação, pedal, sensores, motor, solenoides, chicotes e placa'],
['abrir gabinete, cuba ou placa','abrir carenagem ou placa'],
['Lava e Seca Inverter','Costura Eletrônica'],['LAVA E SECA INVERTER','COSTURA ELETRÔNICA'],['Lava e Seca','máquina de costura'],['Facilita Costura Eletrônica','Simplifica Costura Eletrônica'],['FACILITA COSTURA ELETRÔNICA','SIMPLIFICA COSTURA ELETRÔNICA'],
['É A PLACA MESMO?','ÍNDICE DE CÓDIGOS'],['É a Placa Mesmo?','Índice de códigos'],['Verificações preliminares de alimentação, conectores, chicotes e componentes antes de condenar a placa eletrônica.','Consulte o código, a aplicação e a primeira prova indicada para a família mapeada.'],
['MULTÍMETRO SEM MISTÉRIO','CHECKLIST DE CAMPO'],['Multímetro sem Mistério','Checklist de campo'],['Consulta rápida de escalas, unidades, configuração do instrumento, leitura de medições e erros comuns.','Registre identificação, medições, observações e fechamento da ordem de serviço.'],
['DESMONTE SEM SE PERDER','ATLAS DE SENSORES E COMPONENTES'],['Desmonte sem se Perder','Atlas de sensores e componentes'],['Organize parafusos, conectores, chicotes e fotos de referência antes de remontar a máquina.','Identifique componentes e acesse as rotas de conferência correspondentes.'],
['PRECIFICA CERTO — FATURAMENTO NÃO É LUCRO!','FLUXOGRAMAS DE FALHAS'],['Precifica Certo — Faturamento não é Lucro','Fluxogramas de falhas'],['Precifica Certo — Faturamento não é Lucro!','Fluxogramas de falhas'],['Calculadora editável para considerar peça, deslocamento, mão de obra, despesas e margem no orçamento.','Consulte os caminhos de decisão conforme o sintoma e o resultado da prova.']
];
for(const [a,b] of replacements) html=html.split(a).join(b);
const files=fs.readdirSync('assets/vitrine').filter(x=>x.endsWith('.png')).sort();
html=html.replace(/<div class="carousel-track">[\s\S]*?<\/div><\/div>/, '<div class="carousel-track">'+[...files,...files].map((f,i)=>`<img src="assets/vitrine/${f}" alt="${i<files.length?'Página de consulta Simplifica Costura Eletrônica':''}" ${i>=files.length?'aria-hidden="true"':''} />`).join('')+'</div></div>');
html=html.replace(/<p class="price-before">[\s\S]*?<a class="button checkout"/g,'<a class="button checkout"');
html=html.replace(/<p class="bonus-price">[\s\S]*?<\/p>/g,'');
html=html.replaceAll('Autoteste, códigos, sensores, pedal, sensores, motor, solenoides e placa','Autotestes, códigos, pedal, sensores, motor, solenoides e placa');
html=html.replaceAll('O material serve para qualquer Costura Eletrônica?','O material serve para qualquer máquina de costura eletrônica?');
html=html.replaceAll('Fluxogramas de falhas!','Fluxogramas de falhas');
html=html.replaceAll(' data-value="17.90"','').replaceAll(' data-value="27.90"','');
html=html.replaceAll('</p></article>\n        <article><p class="bonus-label">','</p><p class="bonus-price">Valor: <s>R$ 27,00</s> <strong>GRÁTIS</strong></p></article>\n        <article><p class="bonus-label">');
html=html.replace('Consulte os caminhos de decisão conforme o sintoma e o resultado da prova.</p></article>','Consulte os caminhos de decisão conforme o sintoma e o resultado da prova.</p><p class="bonus-price">Valor: <s>R$ 27,00</s> <strong>GRÁTIS</strong></p></article>');
html=html.replace('<a class="button checkout" data-plan="basico"','<p class="price-before">de R$ 27,90 por:</p><p class="price">R$ 17,90</p><p class="save-chip">Você economiza <strong>R$ 10,00</strong></p><a class="button checkout" data-plan="basico"');
html=html.replace('<a class="button checkout" data-plan="completo"','<p class="price-before">de R$ 37,90 por:</p><p class="price">R$ 27,90</p><p class="save-chip">Você economiza <strong>R$ 10,00</strong></p><a class="button checkout" data-plan="completo"');
html=html.replace('styles.css?v=6c6e664','styles.css?v=costura2');
html=html.replace(/<section class="section guarantee">[\s\S]*?<\/section>/,'');
html=html.replace(/<div class="urgency-bar">[\s\S]*?<\/div>/,'<div class="urgency-bar">SIMPLIFICA COSTURA ELETRÔNICA</div>');
html=html.replace(/🔥 ÚLTIMA CHANCE — OFERTA TERMINA HOJE/g,'ESCOLHA SEU PLANO');
html=html.replace(/<span class="popular">⚡ MAIS VENDIDO<\/span>/,'');
html=html.replace(/<details><summary>Como funciona garantia e reembolso\?<\/summary>[\s\S]*?<\/details>/,'<details><summary>Como funcionam garantia e reembolso?</summary><p>As condições serão informadas no checkout.</p></details>');
fs.writeFileSync('index.html',html);
fs.writeFileSync('site-settings.js',"window.OFFER_TRACKING={offerName:'Simplifica Costura Eletrônica',metaPixelId:'',cashflowScriptUrl:'',cashflowOfferId:'',serverEventsEndpoint:'',checkouts:{basico:'',completo:''}};\n");
