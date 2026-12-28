/*
 * Antworten des Assistenten (chatbot.js) für narcoticbay.com. Keine KI, alles vorbereitet.
 * Fakten kommen aus den Seitentexten (i18n.js) und den Kacheln der Startseite, damit sie bei Änderungen mitgehen.
 * Eigene Sätze stehen nur dort, wo die Seite selbst nichts sagt (Preis, Termin, Kauf): keine Zusagen, nichts erfinden.
 * Sobald Preis, Termin oder Steam-Link auf der Seite stehen: `preis`, `termin` und `kauf` in allen Sprachen anpassen.
 */
(function () {
  'use strict';
  var P = window.NB_I18N;
  if (!P) return;
  var MAIL = '740publishingverlag@gmail.com', INSTA = 'https://www.instagram.com/740_publishing/';
  function rein(s) {
    return String(s || '').replace(/<\/p>\s*<p>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
  }
  /* Zahl aus der Kachel der Startseite, z. B. fact2 = Nebenquests */
  function kachel(k) {
    var s = document.querySelector('.fact [data-i18n="' + k + '"]');
    return s && s.previousElementSibling ? s.previousElementSibling.textContent.trim() : '';
  }

  var X = {
    de: {
      gruss: 'Hi! Ich bin der automatische Assistent von Narcotic Bay. Frag mich zu Spiel, Story, Plattformen, Erscheinen oder Trailern.',
      fallback: 'Darauf habe ich leider keine Antwort. Schreib uns gern eine E-Mail an ' + MAIL + '.',
      was: 'Narcotic Bay ist ein Crime-RPG in Pixelgrafik von 740 Publishing.',
      termin: 'Ein Erscheinungsdatum steht noch nicht auf dieser Seite. Sobald es eins gibt, findest du es hier.',
      preis: 'Ein Preis steht noch nicht auf dieser Seite. Das Spiel ist noch nicht erschienen, du kannst es also noch nicht kaufen.',
      kauf: 'Narcotic Bay kannst du noch nicht kaufen, auch nicht vorbestellen. Auf dieser Seite wird nichts verkauft und nichts bezahlt, deshalb gibt es hier auch keine Rückgabe. Geplant ist die Veröffentlichung auf Steam.',
      andere: 'Andere Plattformen wie Mac, Konsole oder Handy sind auf dieser Seite nicht angekündigt.',
      spielspr: 'Angekündigte Sprachen:',
      trailer: 'Es gibt zwei Trailer auf dieser Seite, beide mit echten Szenen aus dem Spiel:\n- Trailer: vom ersten Tag vor dem Gefängnistor bis zu den Neonnächten\n- Aufbau-Trailer: vom Schrott zum eigenen Betrieb',
      umfang: 'Das steckt drin:',
      offen: 'Dazu steht auf dieser Seite noch nichts, und raten möchte ich nicht. Frag uns gern per E-Mail: ' + MAIL + '.',
      kontakt: 'Schreib uns eine E-Mail an ' + MAIL + ' oder besuch uns auf Instagram: @740_publishing.',
      wer: 'Hinter Narcotic Bay steht 740 Publishing, Inhaber Alessandro Noto, aus Lingen (Ems). Alle Angaben stehen im Impressum.',
      daten: 'Ich laufe nur in deinem Browser und antworte mit vorbereiteten Texten, ohne KI. Was du schreibst, wird weder übertragen noch gespeichert.',
      hallo: 'Hallo! Was möchtest du über Narcotic Bay wissen?', danke: 'Gern! Viel Spaß beim Stöbern.',
      l: { mail: 'E-Mail schreiben', insta: 'Instagram', trailer: 'Trailer', aufbau: 'Aufbau-Trailer', story: 'Story', features: 'Features', crafting: 'Crafting', welt: 'Stadtteile', haus: 'Clubs und Zuhause', imp: 'Impressum', dat: 'Datenschutz' }
    },
    en: {
      gruss: 'Hi! I’m the automated assistant for Narcotic Bay. Ask me about the game, the story, platforms, the release or the trailers.',
      fallback: 'Sorry, I don’t have an answer to that. Feel free to email us at ' + MAIL + '.',
      was: 'Narcotic Bay is a crime RPG in pixel art by 740 Publishing.',
      termin: 'There is no release date on this page yet. As soon as there is one, you’ll find it here.',
      preis: 'There is no price on this page yet. The game isn’t out, so you can’t buy it yet.',
      kauf: 'You can’t buy or pre-order Narcotic Bay yet. Nothing is sold or paid for on this page, so there are no refunds here either. The release is planned on Steam.',
      andere: 'Other platforms such as Mac, consoles or mobile are not announced on this page.',
      spielspr: 'Announced languages:',
      trailer: 'There are two trailers on this page, both with real scenes from the game:\n- Trailer: from your first day outside the prison gate to the city’s neon nights\n- Building trailer: from scrap to a business of your own',
      umfang: 'What’s inside:',
      offen: 'This page doesn’t say anything about that yet, and I’d rather not guess. Just ask us by email: ' + MAIL + '.',
      kontakt: 'Email us at ' + MAIL + ' or find us on Instagram: @740_publishing.',
      wer: 'Narcotic Bay is made by 740 Publishing, owner Alessandro Noto, based in Lingen (Ems), Germany. You’ll find full details in the legal notice.',
      daten: 'I run entirely in your browser and reply with prepared texts, no AI involved. What you type is neither sent anywhere nor stored.',
      hallo: 'Hello! What would you like to know about Narcotic Bay?', danke: 'You’re welcome! Enjoy looking around.',
      l: { mail: 'Send an email', insta: 'Instagram', trailer: 'Trailer', aufbau: 'Building trailer', story: 'Story', features: 'Features', crafting: 'Crafting', welt: 'Districts', haus: 'Clubs and homes', imp: 'Legal notice', dat: 'Privacy' }
    },
    es: {
      gruss: '¡Hola! Soy el asistente automático de Narcotic Bay. Pregúntame por el juego, la historia, las plataformas, el lanzamiento o los tráileres.',
      fallback: 'Lo siento, no tengo respuesta para eso. Escríbenos a ' + MAIL + '.',
      was: 'Narcotic Bay es un RPG criminal en pixel art de 740 Publishing.',
      termin: 'En esta página todavía no hay fecha de lanzamiento. En cuanto la haya, la encontrarás aquí.',
      preis: 'En esta página todavía no hay precio. El juego no ha salido, así que aún no se puede comprar.',
      kauf: 'Narcotic Bay todavía no se puede comprar ni reservar. En esta página no se vende ni se paga nada, por eso tampoco hay devoluciones. El lanzamiento está previsto en Steam.',
      andere: 'En esta página no se han anunciado otras plataformas, como Mac, consolas o móvil.',
      spielspr: 'Idiomas anunciados:',
      trailer: 'En esta página hay dos tráileres, ambos con escenas reales del juego:\n- Tráiler: del primer día ante la puerta de la cárcel a las noches de neón\n- Tráiler de construcción: de la chatarra a tu propio negocio',
      umfang: 'Esto es lo que incluye:',
      offen: 'Esta página todavía no dice nada sobre eso y prefiero no adivinar. Pregúntanos por correo: ' + MAIL + '.',
      kontakt: 'Escríbenos a ' + MAIL + ' o visítanos en Instagram: @740_publishing.',
      wer: 'Detrás de Narcotic Bay está 740 Publishing, de Alessandro Noto, en Lingen (Ems), Alemania. Todos los datos están en el aviso legal.',
      daten: 'Funciono solo en tu navegador y respondo con textos preparados, sin IA. Lo que escribes no se envía ni se guarda.',
      hallo: '¡Hola! ¿Qué quieres saber sobre Narcotic Bay?', danke: '¡De nada! Que disfrutes de la página.',
      l: { mail: 'Escribir un correo', insta: 'Instagram', trailer: 'Tráiler', aufbau: 'Tráiler de construcción', story: 'Historia', features: 'Características', crafting: 'Fabricación', welt: 'Distritos', haus: 'Clubes y casas', imp: 'Aviso legal', dat: 'Privacidad' }
    },
    fr: {
      gruss: 'Salut ! Je suis l’assistant automatique de Narcotic Bay. Pose-moi tes questions sur le jeu, l’histoire, les plateformes, la sortie ou les bandes-annonces.',
      fallback: 'Désolé, je n’ai pas de réponse à cette question. Écris-nous à ' + MAIL + '.',
      was: 'Narcotic Bay est un RPG criminel en pixel art de 740 Publishing.',
      termin: 'Aucune date de sortie ne figure encore sur cette page. Dès qu’il y en aura une, tu la trouveras ici.',
      preis: 'Aucun prix ne figure encore sur cette page. Le jeu n’est pas sorti, il n’est donc pas encore possible de l’acheter.',
      kauf: 'Narcotic Bay ne peut pas encore être acheté ni précommandé. Rien n’est vendu ni payé sur cette page, il n’y a donc pas non plus de remboursement ici. La sortie est prévue sur Steam.',
      andere: 'Aucune autre plateforme (Mac, consoles, mobile) n’est annoncée sur cette page.',
      spielspr: 'Langues annoncées :',
      trailer: 'Il y a deux bandes-annonces sur cette page, toutes deux avec de vraies scènes du jeu :\n- Bande-annonce : du premier jour devant la prison aux nuits de néon\n- Bande-annonce construction : de la ferraille à ta propre affaire',
      umfang: 'Au programme :',
      offen: 'Cette page n’en dit rien pour l’instant et je préfère ne pas deviner. Demande-nous par e-mail : ' + MAIL + '.',
      kontakt: 'Écris-nous à ' + MAIL + ' ou retrouve-nous sur Instagram : @740_publishing.',
      wer: 'Narcotic Bay est réalisé par 740 Publishing, entreprise d’Alessandro Noto, à Lingen (Ems), en Allemagne. Toutes les informations figurent dans les mentions légales.',
      daten: 'Je fonctionne uniquement dans ton navigateur et je réponds avec des textes préparés, sans IA. Ce que tu écris n’est ni transmis ni enregistré.',
      hallo: 'Bonjour ! Que veux-tu savoir sur Narcotic Bay ?', danke: 'Avec plaisir ! Bonne visite.',
      l: { mail: 'Écrire un e-mail', insta: 'Instagram', trailer: 'Bande-annonce', aufbau: 'Bande-annonce construction', story: 'Histoire', features: 'Contenu', crafting: 'Fabrication', welt: 'Quartiers', haus: 'Clubs et logements', imp: 'Mentions légales', dat: 'Confidentialité' }
    },
    it: {
      gruss: 'Ciao! Sono l’assistente automatico di Narcotic Bay. Chiedimi del gioco, della storia, delle piattaforme, dell’uscita o dei trailer.',
      fallback: 'Mi dispiace, non ho una risposta a questa domanda. Scrivici a ' + MAIL + '.',
      was: 'Narcotic Bay è un GDR criminale in pixel art di 740 Publishing.',
      termin: 'Su questa pagina non c’è ancora una data di uscita. Appena ci sarà, la troverai qui.',
      preis: 'Su questa pagina non c’è ancora un prezzo. Il gioco non è uscito, quindi non si può ancora acquistare.',
      kauf: 'Narcotic Bay non si può ancora acquistare né prenotare. Su questa pagina non si vende e non si paga nulla, quindi qui non ci sono nemmeno rimborsi. L’uscita è prevista su Steam.',
      andere: 'Su questa pagina non sono annunciate altre piattaforme come Mac, console o cellulare.',
      spielspr: 'Lingue annunciate:',
      trailer: 'Su questa pagina ci sono due trailer, entrambi con vere scene di gioco:\n- Trailer: dal primo giorno davanti al carcere alle notti al neon\n- Trailer di costruzione: dai rottami a un’attività tutta tua',
      umfang: 'Ecco cosa contiene:',
      offen: 'Questa pagina non dice ancora nulla al riguardo e preferisco non tirare a indovinare. Chiedicelo via e-mail: ' + MAIL + '.',
      kontakt: 'Scrivici a ' + MAIL + ' o trovaci su Instagram: @740_publishing.',
      wer: 'Narcotic Bay è realizzato da 740 Publishing, di Alessandro Noto, a Lingen (Ems), in Germania. Tutti i dati sono nelle note legali.',
      daten: 'Funziono solo nel tuo browser e rispondo con testi già pronti, senza IA. Quello che scrivi non viene inviato né salvato.',
      hallo: 'Ciao! Cosa vuoi sapere su Narcotic Bay?', danke: 'Prego! Buona visita.',
      l: { mail: 'Scrivi un’e-mail', insta: 'Instagram', trailer: 'Trailer', aufbau: 'Trailer di costruzione', story: 'Storia', features: 'Caratteristiche', crafting: 'Crafting', welt: 'Quartieri', haus: 'Club e case', imp: 'Note legali', dat: 'Privacy' }
    }
  };

  /* Je Thema: Frage (auch als Vorschlag) | Stichwörter */
  var Q = {
    de: {
      was: ['Was ist Narcotic Bay?', '=worum geht es,=was ist das,spiel,genre,rpg,rollenspiel,pixel,pixelgrafik,narcotic'],
      story: ['Worum geht es in der Story?', 'story,geschichte,handlung,marc,gefängnis,haft,verraten,verräter,hauptfigur'],
      termin: ['Wann erscheint das Spiel?', 'wann,erscheint,erscheinen,erscheinungsdatum,release,releasedatum,veröffentlichung,termin,datum,rauskommen,=kommt raus,=kommt es,fertig,entwicklungsstand,entwicklung'],
      preis: ['Was kostet das Spiel?', 'kostet,kosten,preis,euro,teuer,kostenlos,gratis'],
      kauf: ['Kann ich es schon kaufen?', 'kaufen,vorbestellen,bestellen,download,herunterladen,runterladen,bezahlen,bezahlung,zahlung,paypal,rückgabe,widerruf,erstattung,geld zurück'],
      plattform: ['Für welche Plattformen kommt es?', 'plattform,plattformen,windows,linux,pc,mac,macbook,konsole,playstation,ps5,xbox,switch,handy,android,iphone,steam deck'],
      sprachen: ['Welche Sprachen gibt es?', 'sprache,sprachen,deutsch,englisch,französisch,italienisch,spanisch,übersetzung'],
      steam: ['Wo finde ich es auf Steam?', 'steam,wunschliste,wishlist,steam seite,shop'],
      trailer: ['Wo ist der Trailer?', 'trailer,video,videos,film,ansehen,gameplay,szenen'],
      features: ['Was kann ich im Spiel machen?', 'features,machen,möglichkeiten,spielinhalt,inhalt,ablauf,polizei,schwarzmarkt,handeln'],
      umfang: ['Wie groß ist das Spiel?', 'umfang,=groß ist das spiel,kapitel,enden,ende,quests,nebenquests,level,skill,skills'],
      crafting: ['Wie funktioniert das Crafting?', 'crafting,herstellen,bauen,aufbau,aufbauen,produktion,anbauen,labor,zuchtzelt,ernte,qualität,rohstoffe,werkbank,markthalle,gewächshaus'],
      welt: ['Welche Stadtteile gibt es?', 'stadt,stadtteil,stadtteile,karte,map,welt,open world,bezirk,bezirke,blackwater bay,wo spielt'],
      autos: ['Welche Fahrzeuge gibt es?', 'auto,autos,fahrzeug,fahrzeuge,fahren,wagen,motorrad,roller,sportwagen,bus'],
      haus: ['Kann ich Immobilien kaufen?', 'haus,häuser,wohnung,immobilie,immobilien,penthouse,club,clubs,hotel,einrichten,wohnen'],
      gangs: ['Welche Gangs gibt es?', 'gang,gangs,bande,banden,fraktion,fraktionen,syndicate,chain dogs,ibex,ruf'],
      alter: ['Ab wie viel Jahren ist es?', 'alter,altersfreigabe,ab 18,jahren,jahre,fsk,usk,jugendschutz,kinder,gewalt,drogen'],
      fiktion: ['Ist das alles erfunden?', 'erfunden,fiktiv,echt,real,wahre geschichte,wahre begebenheit'],
      offen: ['Gibt es Multiplayer oder eine Demo?', 'multiplayer,koop,coop,=zusammen spielen,=online spielen,freunde,demo,beta,tester,early access,controller,gamepad,systemanforderungen,systemvoraussetzungen,grafikkarte,speicherplatz,spielzeit,spieldauer,stunden,mods,dlc,wie lange'],
      kontakt: ['Kontakt', 'kontakt,email,mail,schreiben,erreichen,support,hilfe,instagram,presse,telefon,anrufen,social media'],
      wer: ['Wer steckt hinter dem Spiel?', 'wer,entwickler,macher,studio,firma,publishing,publisher,740,impressum,entwickelt,gemacht,steckt'],
      daten: ['Speicherst du meine Eingaben?', 'datenschutz,daten,speicherst,gespeichert,cookies,tracking,ki,chatgpt,bot,roboter,mensch,wer bist du'],
      hallo: ['Hallo', 'hallo,hi,hey,moin,servus,guten tag,guten morgen,guten abend'],
      danke: ['Danke', 'danke,vielen dank,dankeschön,super,tschüss']
    },
    en: {
      was: ['What is Narcotic Bay?', '=what is it,=what is this,game,genre,rpg,pixel,pixel art,narcotic'],
      story: ['What’s the story?', 'story,plot,marc,prison,jail,betrayed,set up,main character,protagonist'],
      termin: ['When does the game come out?', 'when,release,release date,released,date,=come out,=comes out,=coming out,launch,launching,=available yet,=when can,=can i play it,=can i play the,finished,development'],
      preis: ['How much does it cost?', '=how much,cost,costs,price,pricing,euro,dollars,expensive,free'],
      kauf: ['Can I buy it yet?', 'buy,purchase,pre order,preorder,order,download,pay,payment,paypal,refund,return,money back'],
      plattform: ['Which platforms will it be on?', 'platform,platforms,windows,linux,pc,mac,macbook,macos,console,consoles,playstation,ps5,xbox,switch,mobile,phone,android,iphone,steam deck'],
      sprachen: ['Which languages are supported?', 'language,languages,german,english,french,italian,spanish,translation,translated'],
      steam: ['Where can I find it on Steam?', 'steam,wishlist,steam page,store'],
      trailer: ['Where is the trailer?', 'trailer,trailers,video,videos,watch,gameplay,footage'],
      features: ['What can I do in the game?', 'features,=can i do,=can you do,activities,content,police,cops,black market,trade,trading'],
      umfang: ['How big is the game?', 'big,size,chapters,endings,ending,quests,side quests,level,levels,skill,skills'],
      crafting: ['How does crafting work?', 'crafting,craft,build,building,production,produce,grow,growing,lab,grow tent,harvest,quality,materials,workbench,market hall,greenhouse'],
      welt: ['Which districts are there?', 'city,district,districts,map,world,open world,blackwater bay,area,areas,setting'],
      autos: ['Which vehicles are there?', 'car,cars,vehicle,vehicles,drive,driving,motorcycle,scooter,supercar,bus'],
      haus: ['Can I buy property?', 'house,houses,apartment,property,properties,real estate,penthouse,club,clubs,hotel,home,furnish'],
      gangs: ['Which gangs are there?', 'gang,gangs,faction,factions,syndicate,chain dogs,ibex,reputation'],
      alter: ['What is the age rating?', 'age,age rating,rating,18,years old,kids,children,violence,drugs,esrb,pegi'],
      fiktion: ['Is it all fictional?', 'fictional,fiction,real,true story,invented,=made up'],
      offen: ['Is there multiplayer or a demo?', 'multiplayer,coop,co op,=play together,friends,demo,beta,tester,early access,controller,gamepad,system requirements,requirements,graphics card,disk space,playtime,hours,how long,mods,dlc'],
      kontakt: ['Contact', 'contact,email,mail,write,reach,support,help,instagram,press,telephone,call,social media'],
      wer: ['Who is making the game?', 'who,developer,developers,studio,company,publishing,publisher,740,imprint,legal notice,made,makes,making'],
      daten: ['Do you store what I type?', 'privacy,data,store,stored,cookies,tracking,ai,chatgpt,bot,robot,human,who are you'],
      hallo: ['Hello', 'hello,hi,hey,good morning,good evening'],
      danke: ['Thanks', 'thanks,thank you,thx,great,bye']
    },
    es: {
      was: ['¿Qué es Narcotic Bay?', '=qué es,=de qué trata,juego,género,rpg,rol,píxel,pixel art,narcotic'],
      story: ['¿Cuál es la historia?', 'historia,argumento,trama,marc,cárcel,prisión,traicionó,traición,protagonista'],
      termin: ['¿Cuándo sale el juego?', 'cuándo,sale,salida,lanzamiento,fecha,fecha de lanzamiento,estreno,disponible,terminado,desarrollo'],
      preis: ['¿Cuánto cuesta?', 'cuesta,precio,vale,euros,caro,gratis,gratuito,coste'],
      kauf: ['¿Ya se puede comprar?', 'comprar,compra,reservar,reserva,descargar,descarga,pagar,pago,paypal,reembolso,devolución,devolver,dinero'],
      plattform: ['¿Para qué plataformas sale?', 'plataforma,plataformas,windows,linux,pc,mac,macbook,consola,consolas,playstation,ps5,xbox,switch,móvil,android,iphone,steam deck'],
      sprachen: ['¿Qué idiomas tiene?', 'idioma,idiomas,español,inglés,alemán,francés,italiano,traducción,traducido'],
      steam: ['¿Dónde está en Steam?', 'steam,lista de deseos,deseos,tienda,página de steam'],
      trailer: ['¿Dónde está el tráiler?', 'tráiler,tráileres,vídeo,vídeos,video,ver,gameplay,escenas'],
      features: ['¿Qué se puede hacer en el juego?', '=puedo hacer,=puede hacer,=que hacer,características,contenido,policía,mercado negro,comerciar'],
      umfang: ['¿Cómo de grande es el juego?', 'grande,tamaño,capítulos,finales,final,misiones,misiones secundarias,nivel,niveles,habilidades'],
      crafting: ['¿Cómo funciona la fabricación?', 'fabricación,fabricar,crafting,construir,construcción,producción,producir,cultivar,cultivo,laboratorio,carpa,cosecha,calidad,materiales,mercado,invernadero'],
      welt: ['¿Qué distritos hay?', 'ciudad,distrito,distritos,barrio,barrios,mapa,mundo,mundo abierto,blackwater bay,ambientado'],
      autos: ['¿Qué vehículos hay?', 'coche,coches,carro,auto,vehículo,vehículos,conducir,moto,scooter,deportivo,autobús'],
      haus: ['¿Puedo comprar inmuebles?', 'casa,casas,apartamento,piso,inmueble,inmuebles,propiedades,ático,club,clubes,hotel,vivienda'],
      gangs: ['¿Qué bandas hay?', 'banda,bandas,facción,facciones,syndicate,chain dogs,ibex,reputación'],
      alter: ['¿Para qué edad es?', 'edad,años,18,menores,niños,violencia,drogas,pegi,clasificación'],
      fiktion: ['¿Es todo ficticio?', 'ficticio,ficción,real,hechos reales,historia real,inventado'],
      offen: ['¿Hay multijugador o demo?', 'multijugador,cooperativo,coop,amigos,=jugar juntos,demo,beta,acceso anticipado,mando,controlador,requisitos,tarjeta gráfica,espacio,horas,duración,dura,durar,mods,dlc'],
      kontakt: ['Contacto', 'contacto,contactar,correo,email,mail,escribir,soporte,ayuda,instagram,prensa,teléfono,llamar,redes sociales'],
      wer: ['¿Quién hace el juego?', 'quién,desarrollador,desarrolla,estudio,empresa,publishing,editor,740,aviso legal,hecho,detrás'],
      daten: ['¿Guardas lo que escribo?', 'privacidad,datos,guardas,guardar,cookies,rastreo,ia,chatgpt,bot,robot,humano,quién eres'],
      hallo: ['Hola', 'hola,buenas,buenos días,buenas tardes,buenas noches'],
      danke: ['Gracias', 'gracias,muchas gracias,genial,adiós']
    },
    fr: {
      was: ['C’est quoi, Narcotic Bay ?', '=c est quoi,=de quoi s agit il,jeu,genre,rpg,jeu de rôle,pixel,pixel art,narcotic'],
      story: ['Quelle est l’histoire ?', 'histoire,scénario,intrigue,marc,prison,trahi,trahison,personnage'],
      termin: ['Quand sort le jeu ?', 'quand,sort,sortie,date,date de sortie,lancement,disponible,terminé,développement'],
      preis: ['Combien coûte le jeu ?', 'coûte,coûter,prix,tarif,euros,cher,gratuit,gratuitement'],
      kauf: ['Peut-on déjà l’acheter ?', 'acheter,achat,précommander,précommande,commander,télécharger,téléchargement,payer,paiement,paypal,remboursement,rembourser,retour'],
      plattform: ['Sur quelles plateformes sort-il ?', '=ça marche,fonctionne,plateforme,plateformes,windows,linux,pc,mac,macbook,console,consoles,playstation,ps5,xbox,switch,mobile,téléphone portable,android,iphone,steam deck'],
      sprachen: ['Quelles langues sont prévues ?', 'langue,langues,français,anglais,allemand,italien,espagnol,traduction,traduit'],
      steam: ['Où le trouver sur Steam ?', 'steam,liste de souhaits,souhaits,boutique,page steam'],
      trailer: ['Où est la bande-annonce ?', 'bande annonce,bandes annonces,trailer,vidéo,vidéos,regarder,gameplay,scènes'],
      features: ['Que peut-on faire dans le jeu ?', '=peut on faire,=peux faire,=puis je faire,contenu,activités,possibilités,police,=marché noir,commerce'],
      umfang: ['Quelle est la taille du jeu ?', 'taille,grand,chapitres,fins,quêtes,quêtes secondaires,niveau,niveaux,compétences'],
      crafting: ['Comment marche la fabrication ?', 'fabrication,fabriquer,crafting,artisanat,construire,construction,production,produire,cultiver,culture,labo,laboratoire,tente,récolte,qualité,matériaux,halle,serre'],
      welt: ['Quels quartiers y a-t-il ?', 'ville,quartier,quartiers,carte,monde,monde ouvert,blackwater bay'],
      autos: ['Quels véhicules y a-t-il ?', 'voiture,voitures,véhicule,véhicules,conduire,moto,scooter,supercar,bus'],
      haus: ['Peut-on acheter des logements ?', 'maison,maisons,appartement,logement,logements,immobilier,biens,penthouse,club,clubs,hôtel,habiter'],
      gangs: ['Quels gangs y a-t-il ?', 'gang,gangs,bande,faction,factions,syndicate,chain dogs,ibex,réputation'],
      alter: ['À partir de quel âge ?', 'âge,ans,18,enfants,mineurs,violence,drogue,drogues,pegi,classification'],
      fiktion: ['Est-ce que tout est fictif ?', 'fictif,fiction,réel,vraie histoire,histoire vraie,inventé'],
      offen: ['Y a-t-il un multijoueur ou une démo ?', 'multijoueur,coop,coopératif,amis,=jouer ensemble,démo,bêta,accès anticipé,manette,configuration requise,configuration,carte graphique,espace disque,durée de vie,durée,heures,mods,dlc'],
      kontakt: ['Contact', 'contact,contacter,email,e mail,mail,écrire,joindre,support,aide,instagram,presse,appeler,réseaux sociaux'],
      wer: ['Qui fait le jeu ?', 'qui,développeur,développeurs,studio,entreprise,société,publishing,éditeur,740,mentions légales,derrière'],
      daten: ['Enregistres-tu ce que j’écris ?', 'confidentialité,données,enregistres,enregistré,cookies,pistage,ia,chatgpt,bot,robot,humain,qui es tu'],
      hallo: ['Bonjour', 'bonjour,salut,coucou,bonsoir,hello'],
      danke: ['Merci', 'merci,merci beaucoup,super,au revoir']
    },
    it: {
      was: ['Che cos’è Narcotic Bay?', '=che cos è,=cos è,=di cosa parla,gioco,genere,gdr,rpg,pixel,pixel art,narcotic'],
      story: ['Qual è la storia?', 'storia,trama,marc,carcere,prigione,galera,tradito,tradimento,protagonista'],
      termin: ['Quando esce il gioco?', 'quando,esce,uscita,data,data di uscita,lancio,disponibile,finito,sviluppo'],
      preis: ['Quanto costa?', 'costa,costo,prezzo,euro,caro,gratis,gratuito'],
      kauf: ['Si può già acquistare?', 'acquistare,comprare,acquisto,prenotare,preordine,ordinare,scaricare,download,pagare,pagamento,paypal,rimborso,reso,restituire'],
      plattform: ['Per quali piattaforme esce?', 'piattaforma,piattaforme,windows,linux,pc,mac,macbook,console,playstation,ps5,xbox,switch,cellulare,android,iphone,steam deck'],
      sprachen: ['Quali lingue ci sono?', 'lingua,lingue,italiano,inglese,tedesco,francese,spagnolo,traduzione,tradotto'],
      steam: ['Dove lo trovo su Steam?', 'steam,lista dei desideri,desideri,negozio,pagina steam'],
      trailer: ['Dov’è il trailer?', 'trailer,video,filmato,guardare,gameplay,scene'],
      features: ['Cosa si può fare nel gioco?', '=può fare,=posso fare,=cosa fare,caratteristiche,contenuti,contenuto,attività,polizia,mercato nero,commerciare'],
      umfang: ['Quanto è grande il gioco?', 'grande,dimensioni,capitoli,finali,finale,missioni,missioni secondarie,livello,livelli,abilità'],
      crafting: ['Come funziona il crafting?', 'crafting,costruire,costruisce,costruiscono,costruzione,oggetti,creare,produzione,produrre,coltivare,coltivazione,laboratorio,tenda,raccolto,qualità,materiali,serra,mercato coperto'],
      welt: ['Quali quartieri ci sono?', 'città,quartiere,quartieri,mappa,mondo,mondo aperto,open world,blackwater bay,ambientato'],
      autos: ['Quali veicoli ci sono?', 'auto,macchina,macchine,veicolo,veicoli,guidare,moto,scooter,supercar,autobus'],
      haus: ['Posso comprare immobili?', 'casa,case,appartamento,immobile,immobili,proprietà,attico,club,hotel,abitare'],
      gangs: ['Quali bande ci sono?', 'banda,bande,gang,fazione,fazioni,syndicate,chain dogs,ibex,reputazione'],
      alter: ['Da che età si può giocare?', 'età,anni,18,bambini,minori,violenza,droga,droghe,pegi,classificazione'],
      fiktion: ['È tutto inventato?', 'inventato,fantasia,finzione,reale,storia vera,vero'],
      offen: ['C’è il multiplayer o una demo?', 'multiplayer,multigiocatore,coop,cooperativa,amici,=giocare insieme,demo,beta,accesso anticipato,controller,gamepad,requisiti,scheda grafica,spazio,ore,durata,dura,durare,mod,dlc'],
      kontakt: ['Contatto', 'contatto,contatti,contattare,email,e mail,mail,scrivere,supporto,assistenza,aiuto,instagram,stampa,telefono,chiamare,social'],
      wer: ['Chi realizza il gioco?', 'chi,sviluppatore,sviluppatori,studio,azienda,publishing,editore,740,note legali,realizza,dietro'],
      daten: ['Salvi quello che scrivo?', 'privacy,dati,salvi,salvare,cookie,tracciamento,ia,chatgpt,bot,robot,umano,chi sei'],
      hallo: ['Ciao', 'ciao,salve,buongiorno,buonasera'],
      danke: ['Grazie', 'grazie,grazie mille,ottimo,arrivederci']
    }
  };

  function wissen(l) {
    var p = {}, x = X[l], q = Q[l], k;
    for (k in P[l]) p[k] = rein(P[l][k]);
    var teile = p.platforms.split(' · ');
    var L = {
      mail: { t: x.l.mail, h: 'mailto:' + MAIL }, insta: { t: x.l.insta, h: INSTA },
      trailer: { t: x.l.trailer, h: '#trailer' }, aufbau: { t: x.l.aufbau, h: '#aufbau' }, story: { t: x.l.story, h: '#story' },
      features: { t: x.l.features, h: '#features' }, crafting: { t: x.l.crafting, h: '#crafting' }, welt: { t: x.l.welt, h: '#world' },
      haus: { t: x.l.haus, h: '#homes' }, imp: { t: x.l.imp, h: 'impressum.html' }, dat: { t: x.l.dat, h: 'datenschutz.html' }
    };
    var A = {
      was: [x.was + '\n' + p.tagline, [L.story, L.trailer], ['story', 'features', 'termin']],
      story: [p.story_p, [L.story, L.trailer], ['features', 'gangs', 'welt']],
      termin: [p.status + '.\n' + x.termin, [L.insta], ['preis', 'plattform', 'steam']],
      preis: [x.preis, [], ['termin', 'plattform', 'kauf']],
      kauf: [x.kauf, [], ['termin', 'preis', 'steam']],
      plattform: [teile[0] + '.\n' + x.andere, [], ['sprachen', 'termin', 'offen']],
      sprachen: [x.spielspr + ' ' + (teile[1] || '') + '.', [], ['plattform', 'termin']],
      steam: [p.cta_btn + '.\n' + p.cta_p, [], ['termin', 'preis', 'trailer']],
      trailer: [x.trailer, [L.trailer, L.aufbau], ['story', 'crafting', 'termin']],
      features: ['- ' + ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'].map(function (f) { return p[f + '_h']; }).join('\n- ') + '\n' + p.f1_p, [L.features], ['crafting', 'autos', 'haus', 'gangs']],
      umfang: [x.umfang + ['fact1', 'fact2', 'fact3', 'fact4', 'fact5'].map(function (f) { return '\n- ' + kachel(f) + ' ' + p[f]; }).join(''), [L.features], ['features', 'welt', 'offen']],
      crafting: [p.craft_lead + '\n- ' + p.c1_h + ': ' + p.c1_p + '\n- ' + p.c3_h + ': ' + p.c3_p, [L.crafting, L.aufbau], ['features', 'haus', 'trailer']],
      welt: [p.world_lead, [L.welt], ['autos', 'gangs', 'haus']],
      autos: [p.f5_p, [L.features], ['welt', 'features']],
      haus: [p.f3_p, [L.haus], ['crafting', 'welt']],
      gangs: [p.f4_p, [L.features], ['story', 'welt']],
      alter: [p.age, [], ['fiktion', 'was']],
      fiktion: [p.fiction, [], ['story', 'alter']],
      offen: [x.offen, [L.mail], ['plattform', 'termin', 'umfang']],
      kontakt: [x.kontakt, [L.mail, L.insta], ['wer', 'termin']],
      wer: [x.wer, [L.imp, L.insta], ['kontakt', 'was']],
      daten: [x.daten, [L.dat], ['kontakt', 'was']],
      hallo: [x.hallo, [], ['was', 'termin', 'plattform', 'trailer']],
      danke: [x.danke, [], ['trailer', 'termin', 'kontakt']]
    };
    function fragen(ids) { return ids.map(function (i) { return q[i][0]; }); }
    return {
      titel: 'Narcotic Bay', schwach: ['spiel', 'spiele', 'game', 'juego', 'jeu', 'gioco', 'narcotic', 'bay'], relativZu: 'seite', begruessung: x.gruss,
      vorschlaege: fragen(['was', 'termin', 'preis', 'plattform', 'trailer', 'kontakt']),
      fallback: { a: x.fallback, links: [L.mail, L.insta], next: fragen(['was', 'termin', 'plattform', 'kontakt']) },
      faq: Object.keys(A).map(function (id) { return { id: id, gruss: id === 'hallo' || id === 'danke', q: q[id][0], k: q[id][1].split(','), a: A[id][0], links: A[id][1], next: fragen(A[id][2]) }; })
    };
  }

  window.ChatbotWissen = { sprachen: {} };
  Object.keys(X).forEach(function (l) { if (P[l]) window.ChatbotWissen.sprachen[l] = wissen(l); });
})();
