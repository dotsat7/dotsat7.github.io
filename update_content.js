const fs = require('fs');
const path = require('path');

const dir = 'c:\\projects\\dotSAT\\dotsat7.github.io';
const indexFile = path.join(dir, 'index.html');
let content = fs.readFileSync(indexFile, 'utf8');

// Replace images using strings
content = content.replace('images/hero_ai_network.png', 'images/abstract_glass_hero.png');
content = content.replace('images/hero_ai_network.png', 'images/abstract_glass_hero.png'); // in case it appears twice (hero & meta)
content = content.replace('https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', 'images/abstract_glass_feature.png');

// Helper to do simple string replacement
const replaceStr = (search, replace) => {
    content = content.split(search).join(replace);
};

// Update English Translations
replaceStr(
    '"hero_title": "Turning complex ideas into production-ready systems."',
    '"hero_title": "We build AI systems that actually work in production."'
);
replaceStr(
    '"hero_subtitle": "At dotSat7, we help businesses use AI and modern technology to scale sustainably — from early concepts to real-world implementation."',
    '"hero_subtitle": "Stop chasing AI hype. We design, prototype, and deliver robust automation backends and intelligent agents that scale your business sustainably."'
);
replaceStr(
    '"intro_p1": "<strong class=\\"text-white\\">AI is changing every industry.</strong>"',
    '"intro_p1": "<strong class=\\"text-white\\">AI is changing every industry, but integrating it shouldn\'t distract you.</strong>"'
);
replaceStr(
    '"intro_p2": "It allows businesses to scale in ways that were hard to imagine just a few years ago — but learning, integrating, and maintaining AI systems can quickly become overwhelming."',
    '"intro_p2": "We take on the complexity of APIs, backends, and agent orchestration so you can focus on running your business."'
);
replaceStr(
    '"intro_p3": "<strong class=\\"text-white\\">At dotSat7, we take on that complexity for you.</strong>"',
    '"intro_p3": ""'
);
replaceStr(
    '"intro_p4": "We use AI as a practical engineering tool to design, prototype, and implement solutions in a sustainable way, so you can focus on running and growing your business — not on wiring chatbots, connecting APIs, or chasing the latest tools."',
    '"intro_p4": ""'
);

// Update Portuguese Translations
replaceStr(
    '"hero_title": "Transformando ideias complexas em sistemas prontos para produção."',
    '"hero_title": "Construímos sistemas de IA que realmente funcionam em produção."'
);
replaceStr(
    '"hero_subtitle": "Na dotSat7, ajudamos empresas a usar IA e tecnologia moderna para escalar de forma sustentável — desde os primeiros conceitos até a implementação no mundo real."',
    '"hero_subtitle": "Pare de correr atrás do hype da IA. Nós projetamos, prototipamos e entregamos backends de automação robustos e agentes inteligentes que escalam o seu negócio de forma sustentável."'
);
replaceStr(
    '"intro_p1": "<strong class=\\"text-white\\">A IA está mudando todas as indústrias.</strong>"',
    '"intro_p1": "<strong class=\\"text-white\\">A IA está mudando todas as indústrias, mas a integração não deve distraí-lo.</strong>"'
);
replaceStr(
    '"intro_p2": "Ela permite que as empresas cresçam de maneiras que eram difíceis de imaginar há alguns anos — mas aprender, integrar e manter sistemas de IA pode rapidamente se tornar avassalador."',
    '"intro_p2": "Nós assumimos a complexidade de APIs, backends e orquestração de agentes para que você possa focar em gerenciar o seu negócio."'
);
replaceStr(
    '"intro_p3": "<strong class=\\"text-white\\">Na dotSat7, assumimos essa complexidade por você.</strong>"',
    '"intro_p3": ""'
);
replaceStr(
    '"intro_p4": "Usamos a IA como uma ferramenta prática de engenharia para projetar, prototipar e implementar soluções de forma sustentável, para que você possa focar em gerenciar e expandir o seu negócio — e não em conectar chatbots, integrar APIs ou correr atrás das ferramentas mais recentes."',
    '"intro_p4": ""'
);

fs.writeFileSync(indexFile, content);
console.log('Successfully updated index.html with new copy and images!');
