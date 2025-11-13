// Transition Page 1 -> Page 2
document.getElementById('toPage2').addEventListener('click', function(){
    document.getElementById('page1').classList.add('hidden');
    document.getElementById('page2').classList.remove('hidden');
});

// Transition Page 2 -> Page 3
document.getElementById('toPage3').addEventListener('click', function(){
    document.getElementById('page2').classList.add('hidden');
    const page3 = document.getElementById('page3');
    page3.classList.remove('hidden');

    // Texte tapé
    const textToType = `
Mon amour, mon cœur, mon bonheur,

Aujourd’hui c’est ton jour, celui où le monde a eu la chance de te voir naître, celui où la vie a décidé de me faire un cadeau en te créant, toi, la plus belle des créations mashallah 😍 Et franchement, je ne pourrais pas être plus fière, plus reconnaissante, plus amoureuse que je le suis en ce moment. J’ai pris le temps de t’écrire ce que je ressens tout en me retenant car autrement j’aurais fait deux livres, mais j’ai pris le temps de le faire en m’aidant de quelques connaissances que j’ai acquises en mes années d’études🤍 Ceci n’est pas énorme je le sais mais j’ai voulu créer quelque chose d’original, qui s’améliorera d’année en année 🫶🏽

Je ne sais même pas par où commencer tellement tu comptes pour moi. Tu es devenu mon repère, ma force par dessus tout , celui qui fait battre mon cœur un peu plus fort à chaque sourire, à chaque regard, à chaque message. Grâce à toi, j’ai découvert ce que c’est d’aimer vraiment, sincèrement, mais aussi ce que c’est d’être aimée vraiment et sincèrement. Tu es mon évidence, celle que la vie met une fois sur notre chemin et qu’on ne veut plus jamais perdre. Tellement évident que je me dis « mariée » et non pas en couple ou en relation, car oui c’est un luxe de se dire « pas la peine de chercher, j’ai deja trouvé ma moitié 🔒 »

Je te vois, je te regarde vivre, avancer, faire énormément d’effort, te battre encore et encore, réussir, et je suis tellement fière de toi❤️ tu n’abandonnes jamais ! Je sais que c’est loin d’être facile mais ton courage et ton mental sont tes plus grandes forces, tu ne peux pas savoir a quel point tu es parfait comme tu es ❤️ Fière de l’homme que tu es, de tout ce que tu accomplis, de la personne incroyable que tu deviens chaque jour un peu plus. Fière d’être à tes côtés, de partager ta vie, tes rêves, tes peurs, tes rires. Tu me rends meilleure, tu me donnes envie d’aller plus loin, de croire encore plus fort en l’amour mais surtout en NOUS🫀.

Tu es ma plus belle rencontre, celle que je n’attendais pas, celle qui a tout changé.
Avec toi, chaque jour a un goût différent, plus doux, plus vrai, juste parfait . Même les jours simples deviennent beaux parceque tu es là. Tu me rends heureuse, vraiment heureuse, d’une façon que je ne saurais même pas expliquer avec des mots. C’est juste là, dans mon cœur, dans cette joie que je ressens chaque fois que je pense à toi, que je te vois, ou juste en recevant ta notification 💜

Alors aujourd’hui, pour ton anniversaire, je veux juste te dire MERCI .
Merci d’être toi. Merci de m’aimer comme tu le fais, avec douceur, sincérité, et patience (que tu n’a pas habituellement mais que avec moi tu fait de ton mieux et c’est énorme pour moi❤️) Merci pour ton soutien, ton humour, ta présence, ton regard qui me rassure, ta voix qui me calme. Merci d’être mon amour, mon pilier, mon refuge, mon petit bichou d’amour ♌️. Merci de faire autant d’effort pour moi car même si je ne le montre pas, je vois tout ce que tu fait, et tu ne peux pas savoir à quel point tu es parfait. Merci de m’avoir appris ce qu’est réellement l’amour car sans toi  je ne l’aurai jamais connue, merci de continuer de m’aimer encore et encore, de me supporter , merci d’être un ami, un bon mari, un père, un frère .. Pour moi, merci de rendre ma vie plus belle, plus pétillante, plus joyeuse. Mercii pour tout l’amour que tu me portes. Merci simplement d’être né 🫶🏽

Je voulais te dire aussi, que tu es l’homme le plus doux, gentil, bienveillant, protecteur, beau que j’ai jamais vu de ma vie, je ne savais pas que de tels hommes existait encore, de vrais gentleman, des hommes PARFAITS, tu a tout pour être fière mon amour, ne doutes jamais de ta valeur car tu vaux plus que de l’or , tout mignon avec ta petite tête, tu es peut être le grand polak pour les autres, mais tu resteras toujours mon petit Amayas d’amour à moi 💘

Je te souhaite tout le bonheur du monde, mon cœur. Je veux que ta vie soit remplie de réussite, de sourires, et de tout ce que ton cœur désire. Et surtout, je veux continuer à marcher à tes côtés, à t’encourager, à te chérir, à t’aimer encore et encore, un peu plus tout les jour. J’espère un jour arriver à t’apporter TOUT ce bonheur là que tu mérites 💕

Que Dieu te préserve, qu’il t’accorde la santé, la réussite et la paix intérieure. Qu’Il veille sur toi comme moi je veille sur ton bonheur. Tu mérites le meilleur, et si je pouvais, je t’offrirais l’univers tout entier pour te remercier d’exister.

J’espère que tu sens à quel point je t’aime, à quel point je suis fière d’être à toi. J’espère que je suis une bonne copine pour toi en tout cas je fait de tout mon mieux, j’espère que tu es vraiment heureux avec moi car c’est tout ce qui m’importe au final🫶🏽
Joyeux anniversaire, mon amour💖
Je t’aime d’un amour vrai, profond et infini , aujourd’hui, demain, et pour l’éternité . Mille milliards de bisous mon petit ange💋 Fait attention a toi et profites de tes 22ans❤️

Et ne l’oublie jamais , « à travers le temps et les vie et même dans l’au delà , ton âme sera toujours celle que je garderais près de moi, pour l’aimer encore une fois 💞 »
`;
    typeWriter(textToType, document.getElementById('typed-text'), 50);
    startHeartRain();
});

// Fonction texte tapé
function typeWriter(text, element, delay){
    let i=0;
    element.textContent='';
    function typing(){
        if(i<text.length){
            element.textContent+=text.charAt(i);
            i++;
            setTimeout(typing, delay);
        }
    }
    typing();
}

// Fonction pluie de cœurs
function startHeartRain(){
    const heartContainer = document.getElementById('heart-container');
    const heartSymbols = ['❤️','💖','✨','💕','💘'];
    const interval = setInterval(()=>{
        const heart = document.createElement('span');
        heart.classList.add('heart');
        heart.innerHTML = heartSymbols[Math.floor(Math.random()*heartSymbols.length)];
        heart.style.left = `${Math.random()*100}vw`;
        const duration = Math.random()*5+5;
        heart.style.fontSize = `${Math.random()*30+20}px`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.top='-50px';
        heartContainer.appendChild(heart);
        setTimeout(()=>{heart.remove()}, duration*1000);
    },150);
    setTimeout(()=>{clearInterval(interval)},30000);
}