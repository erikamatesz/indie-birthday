import type { Locale } from "@/lib/i18n";

export type InstallText = {
  title: string;
  intro: string;
  installNow: string;
  installedNote: string;
  pick: string;
  tabs: { android: string; ios: string; desktop: string };
  android: string[];
  androidNote: string;
  ios: string[];
  iosNote: string;
  desktop: string[];
  whyTitle: string;
  why: string[];
  /** Nomes dos itens de menu como aparecem nos navegadores, para as ilustrações. */
  ui: {
    addHome: string;
    installApp: string;
    install: string;
    androidOther: [string, string, string];
    iosAddHome: string;
    iosAdd: string;
    iosOther: [string, string];
    cancel: string;
  };
};

export const INSTALL: Record<Locale, InstallText> = {
  pt: {
    title: "Como transformar num app",
    intro:
      "O Indie Birthday funciona no navegador, mas você pode colocar o bolinho na tela de início do celular. Ele abre em tela cheia, como um app, sem precisar de loja.",
    installNow: "Instalar agora",
    installedNote: "Tudo certo: você já está usando o Indie Birthday como app neste aparelho.",
    pick: "Escolha o seu aparelho:",
    tabs: { android: "Android", ios: "iPhone e iPad", desktop: "Computador" },
    android: [
      "Abra indie-birthday.vercel.app no Chrome.",
      "Toque no menu ⋮, no canto de cima, à direita.",
      "Toque em “Adicionar à tela inicial” ou “Instalar app”.",
      "Confirme em “Instalar”. O bolinho aparece na sua tela inicial.",
    ],
    androidNote: "Em outros navegadores, como o Samsung Internet, a opção fica no menu ☰ e tem um nome parecido.",
    ios: [
      "Abra indie-birthday.vercel.app no Safari.",
      "Toque em Compartilhar, o quadrado com a seta para cima. Nas versões mais novas do iOS, ele fica dentro do menu •••.",
      "Role a lista e toque em “Adicionar à Tela de Início”.",
      "Toque em “Adicionar”, no canto de cima. Pronto: o bolinho aparece na tela de início.",
    ],
    iosNote: "No iOS 16.4 ou mais novo, também dá para fazer isso pelo Chrome e por outros navegadores, pelo mesmo botão Compartilhar.",
    desktop: [
      "Abra o site no Chrome ou no Edge.",
      "Clique no ícone de instalar, na ponta direita da barra de endereço. Se não aparecer, abra o menu ⋮ e procure “Instalar Indie Birthday”.",
      "Confirme em “Instalar”. O app abre numa janela própria e ganha um atalho no computador.",
    ],
    whyTitle: "Por que instalar?",
    why: [
      "Abre direto da tela inicial, como qualquer app.",
      "Tela cheia, sem a barra do navegador.",
      "Ocupa quase nada de espaço e não passa por loja de apps.",
    ],
    ui: {
      addHome: "Adicionar à tela inicial",
      installApp: "Instalar app",
      install: "Instalar",
      androidOther: ["Nova guia", "Histórico", "Favoritos"],
      iosAddHome: "Adicionar à Tela de Início",
      iosAdd: "Adicionar",
      iosOther: ["Copiar", "Adicionar aos Favoritos"],
      cancel: "Cancelar",
    },
  },
  en: {
    title: "How to turn it into an app",
    intro:
      "Indie Birthday works in the browser, but you can put the little cake on your phone’s home screen. It opens full screen, like an app, with no app store needed.",
    installNow: "Install now",
    installedNote: "All set: you’re already using Indie Birthday as an app on this device.",
    pick: "Choose your device:",
    tabs: { android: "Android", ios: "iPhone and iPad", desktop: "Computer" },
    android: [
      "Open indie-birthday.vercel.app in Chrome.",
      "Tap the ⋮ menu in the top right corner.",
      "Tap “Add to Home screen” or “Install app”.",
      "Confirm with “Install”. The cake shows up on your home screen.",
    ],
    androidNote: "In other browsers, like Samsung Internet, the option is in the ☰ menu with a similar name.",
    ios: [
      "Open indie-birthday.vercel.app in Safari.",
      "Tap Share, the square with an arrow pointing up. In newer iOS versions, it’s inside the ••• menu.",
      "Scroll down and tap “Add to Home Screen”.",
      "Tap “Add” in the top corner. Done: the cake shows up on your home screen.",
    ],
    iosNote: "On iOS 16.4 or later, you can also do this from Chrome and other browsers, using the same Share button.",
    desktop: [
      "Open the site in Chrome or Edge.",
      "Click the install icon at the right end of the address bar. If it isn’t there, open the ⋮ menu and look for “Install Indie Birthday”.",
      "Confirm with “Install”. The app opens in its own window and gets a shortcut on your computer.",
    ],
    whyTitle: "Why install it?",
    why: [
      "Opens straight from your home screen, like any app.",
      "Full screen, without the browser bar.",
      "Takes almost no space and skips the app store.",
    ],
    ui: {
      addHome: "Add to Home screen",
      installApp: "Install app",
      install: "Install",
      androidOther: ["New tab", "History", "Bookmarks"],
      iosAddHome: "Add to Home Screen",
      iosAdd: "Add",
      iosOther: ["Copy", "Add Bookmark"],
      cancel: "Cancel",
    },
  },
  es: {
    title: "Cómo convertirlo en una app",
    intro:
      "Indie Birthday funciona en el navegador, pero puedes poner el pastelito en la pantalla de inicio del móvil. Se abre a pantalla completa, como una app, sin pasar por ninguna tienda.",
    installNow: "Instalar ahora",
    installedNote: "Todo listo: ya estás usando Indie Birthday como app en este dispositivo.",
    pick: "Elige tu dispositivo:",
    tabs: { android: "Android", ios: "iPhone y iPad", desktop: "Ordenador" },
    android: [
      "Abre indie-birthday.vercel.app en Chrome.",
      "Toca el menú ⋮, arriba a la derecha.",
      "Toca “Añadir a pantalla de inicio” o “Instalar aplicación”.",
      "Confirma con “Instalar”. El pastelito aparece en tu pantalla de inicio.",
    ],
    androidNote: "En otros navegadores, como Samsung Internet, la opción está en el menú ☰ con un nombre parecido.",
    ios: [
      "Abre indie-birthday.vercel.app en Safari.",
      "Toca Compartir, el cuadrado con una flecha hacia arriba. En las versiones más nuevas de iOS, está dentro del menú •••.",
      "Desplázate y toca “Añadir a pantalla de inicio”.",
      "Toca “Añadir” arriba. Listo: el pastelito aparece en tu pantalla de inicio.",
    ],
    iosNote: "En iOS 16.4 o posterior, también puedes hacerlo desde Chrome y otros navegadores, con el mismo botón Compartir.",
    desktop: [
      "Abre el sitio en Chrome o Edge.",
      "Haz clic en el icono de instalar, al final de la barra de direcciones. Si no aparece, abre el menú ⋮ y busca “Instalar Indie Birthday”.",
      "Confirma con “Instalar”. La app se abre en su propia ventana y tiene un acceso directo en tu ordenador.",
    ],
    whyTitle: "¿Por qué instalarla?",
    why: [
      "Se abre directamente desde la pantalla de inicio, como cualquier app.",
      "Pantalla completa, sin la barra del navegador.",
      "Casi no ocupa espacio y no pasa por ninguna tienda de apps.",
    ],
    ui: {
      addHome: "Añadir a pantalla de inicio",
      installApp: "Instalar aplicación",
      install: "Instalar",
      androidOther: ["Nueva pestaña", "Historial", "Marcadores"],
      iosAddHome: "Añadir a pantalla de inicio",
      iosAdd: "Añadir",
      iosOther: ["Copiar", "Añadir marcador"],
      cancel: "Cancelar",
    },
  },
  fr: {
    title: "Comment en faire une app",
    intro:
      "Indie Birthday fonctionne dans le navigateur, mais tu peux mettre le petit gâteau sur l’écran d’accueil de ton téléphone. Il s’ouvre en plein écran, comme une app, sans passer par un store.",
    installNow: "Installer maintenant",
    installedNote: "C’est bon : tu utilises déjà Indie Birthday comme une app sur cet appareil.",
    pick: "Choisis ton appareil :",
    tabs: { android: "Android", ios: "iPhone et iPad", desktop: "Ordinateur" },
    android: [
      "Ouvre indie-birthday.vercel.app dans Chrome.",
      "Touche le menu ⋮, en haut à droite.",
      "Touche « Ajouter à l’écran d’accueil » ou « Installer l’application ».",
      "Confirme avec « Installer ». Le petit gâteau apparaît sur ton écran d’accueil.",
    ],
    androidNote: "Dans d’autres navigateurs, comme Samsung Internet, l’option se trouve dans le menu ☰ sous un nom proche.",
    ios: [
      "Ouvre indie-birthday.vercel.app dans Safari.",
      "Touche Partager, le carré avec une flèche vers le haut. Dans les versions récentes d’iOS, il se trouve dans le menu •••.",
      "Fais défiler et touche « Sur l’écran d’accueil ».",
      "Touche « Ajouter » en haut. Et voilà : le petit gâteau apparaît sur ton écran d’accueil.",
    ],
    iosNote: "Avec iOS 16.4 ou plus récent, tu peux aussi le faire depuis Chrome et d’autres navigateurs, avec le même bouton Partager.",
    desktop: [
      "Ouvre le site dans Chrome ou Edge.",
      "Clique sur l’icône d’installation, au bout à droite de la barre d’adresse. Si elle n’apparaît pas, ouvre le menu ⋮ et cherche « Installer Indie Birthday ».",
      "Confirme avec « Installer ». L’app s’ouvre dans sa propre fenêtre et a un raccourci sur ton ordinateur.",
    ],
    whyTitle: "Pourquoi l’installer ?",
    why: [
      "Elle s’ouvre directement depuis l’écran d’accueil, comme n’importe quelle app.",
      "Plein écran, sans la barre du navigateur.",
      "Elle ne prend presque pas de place et ne passe pas par un store.",
    ],
    ui: {
      addHome: "Ajouter à l’écran d’accueil",
      installApp: "Installer l’application",
      install: "Installer",
      androidOther: ["Nouvel onglet", "Historique", "Favoris"],
      iosAddHome: "Sur l’écran d’accueil",
      iosAdd: "Ajouter",
      iosOther: ["Copier", "Ajouter un signet"],
      cancel: "Annuler",
    },
  },
  it: {
    title: "Come trasformarlo in un’app",
    intro:
      "Indie Birthday funziona nel browser, ma puoi mettere la tortina nella schermata Home del telefono. Si apre a schermo intero, come un’app, senza passare da nessuno store.",
    installNow: "Installa ora",
    installedNote: "Tutto a posto: stai già usando Indie Birthday come app su questo dispositivo.",
    pick: "Scegli il tuo dispositivo:",
    tabs: { android: "Android", ios: "iPhone e iPad", desktop: "Computer" },
    android: [
      "Apri indie-birthday.vercel.app in Chrome.",
      "Tocca il menu ⋮, in alto a destra.",
      "Tocca “Aggiungi a schermata Home” o “Installa app”.",
      "Conferma con “Installa”. La tortina compare nella schermata Home.",
    ],
    androidNote: "In altri browser, come Samsung Internet, l’opzione si trova nel menu ☰ con un nome simile.",
    ios: [
      "Apri indie-birthday.vercel.app in Safari.",
      "Tocca Condividi, il quadrato con la freccia verso l’alto. Nelle versioni più recenti di iOS si trova nel menu •••.",
      "Scorri e tocca “Aggiungi alla schermata Home”.",
      "Tocca “Aggiungi” in alto. Fatto: la tortina compare nella schermata Home.",
    ],
    iosNote: "Con iOS 16.4 o successivo puoi farlo anche da Chrome e da altri browser, con lo stesso pulsante Condividi.",
    desktop: [
      "Apri il sito in Chrome o Edge.",
      "Clicca sull’icona di installazione, in fondo a destra nella barra degli indirizzi. Se non c’è, apri il menu ⋮ e cerca “Installa Indie Birthday”.",
      "Conferma con “Installa”. L’app si apre in una finestra tutta sua e ha un collegamento sul computer.",
    ],
    whyTitle: "Perché installarla?",
    why: [
      "Si apre direttamente dalla schermata Home, come qualsiasi app.",
      "Schermo intero, senza la barra del browser.",
      "Non occupa quasi spazio e non passa dallo store.",
    ],
    ui: {
      addHome: "Aggiungi a schermata Home",
      installApp: "Installa app",
      install: "Installa",
      androidOther: ["Nuova scheda", "Cronologia", "Preferiti"],
      iosAddHome: "Aggiungi alla schermata Home",
      iosAdd: "Aggiungi",
      iosOther: ["Copia", "Aggiungi segnalibro"],
      cancel: "Annulla",
    },
  },
  de: {
    title: "So wird daraus eine App",
    intro:
      "Indie Birthday läuft im Browser, aber du kannst den kleinen Kuchen auf den Startbildschirm deines Handys legen. Er öffnet sich im Vollbild wie eine App, ganz ohne App-Store.",
    installNow: "Jetzt installieren",
    installedNote: "Alles erledigt: Du nutzt Indie Birthday auf diesem Gerät schon als App.",
    pick: "Wähle dein Gerät:",
    tabs: { android: "Android", ios: "iPhone und iPad", desktop: "Computer" },
    android: [
      "Öffne indie-birthday.vercel.app in Chrome.",
      "Tippe oben rechts auf das Menü ⋮.",
      "Tippe auf „Zum Startbildschirm hinzufügen“ oder „App installieren“.",
      "Bestätige mit „Installieren“. Der Kuchen erscheint auf deinem Startbildschirm.",
    ],
    androidNote: "In anderen Browsern wie Samsung Internet findest du die Option im Menü ☰ unter einem ähnlichen Namen.",
    ios: [
      "Öffne indie-birthday.vercel.app in Safari.",
      "Tippe auf Teilen, das Quadrat mit dem Pfeil nach oben. In neueren iOS-Versionen steckt es im Menü •••.",
      "Scrolle nach unten und tippe auf „Zum Home-Bildschirm“.",
      "Tippe oben auf „Hinzufügen“. Fertig: Der Kuchen erscheint auf deinem Home-Bildschirm.",
    ],
    iosNote: "Ab iOS 16.4 geht das auch in Chrome und anderen Browsern, über dieselbe Teilen-Taste.",
    desktop: [
      "Öffne die Seite in Chrome oder Edge.",
      "Klicke auf das Installieren-Symbol ganz rechts in der Adressleiste. Wenn es fehlt, öffne das Menü ⋮ und suche „Indie Birthday installieren“.",
      "Bestätige mit „Installieren“. Die App öffnet sich in einem eigenen Fenster und bekommt eine Verknüpfung auf deinem Computer.",
    ],
    whyTitle: "Warum installieren?",
    why: [
      "Öffnet sich direkt vom Startbildschirm, wie jede andere App.",
      "Vollbild, ohne Browserleiste.",
      "Braucht kaum Speicher und keinen App-Store.",
    ],
    ui: {
      addHome: "Zum Startbildschirm hinzufügen",
      installApp: "App installieren",
      install: "Installieren",
      androidOther: ["Neuer Tab", "Verlauf", "Lesezeichen"],
      iosAddHome: "Zum Home-Bildschirm",
      iosAdd: "Hinzufügen",
      iosOther: ["Kopieren", "Lesezeichen hinzufügen"],
      cancel: "Abbrechen",
    },
  },
  eo: {
    title: "Kiel fari el ĝi apon",
    intro:
      "Indie Birthday funkcias en la retumilo, sed vi povas meti la kuketon sur la hejman ekranon de via telefono. Ĝi malfermiĝas plenekrane, kiel apo, sen apvendejo.",
    installNow: "Instali nun",
    installedNote: "Ĉio en ordo: vi jam uzas Indie Birthday kiel apon en ĉi tiu aparato.",
    pick: "Elektu vian aparaton:",
    tabs: { android: "Android", ios: "iPhone kaj iPad", desktop: "Komputilo" },
    android: [
      "Malfermu indie-birthday.vercel.app en Chrome.",
      "Tuŝu la menuon ⋮, supre dekstre.",
      "Tuŝu “Add to Home screen” aŭ “Install app” (la nomoj aperas en la lingvo de via telefono).",
      "Konfirmu per “Install”. La kuketo aperas sur via hejma ekrano.",
    ],
    androidNote: "En aliaj retumiloj, ekzemple Samsung Internet, la opcio troviĝas en la menuo ☰ kun simila nomo.",
    ios: [
      "Malfermu indie-birthday.vercel.app en Safari.",
      "Tuŝu Kunhavigi, la kvadraton kun sago supren. En la plej novaj versioj de iOS, ĝi estas en la menuo •••.",
      "Rulumu kaj tuŝu “Add to Home Screen” (en la lingvo de via telefono).",
      "Tuŝu “Add” supre. Farite: la kuketo aperas sur via hejma ekrano.",
    ],
    iosNote: "Ekde iOS 16.4, vi povas fari tion ankaŭ per Chrome kaj aliaj retumiloj, per la sama butono Kunhavigi.",
    desktop: [
      "Malfermu la retejon en Chrome aŭ Edge.",
      "Alklaku la instalan piktogramon ĉe la dekstra fino de la adresbreto. Se ĝi ne aperas, malfermu la menuon ⋮ kaj serĉu “Install Indie Birthday”.",
      "Konfirmu per “Install”. La apo malfermiĝas en propra fenestro kaj ricevas ŝparvojon en via komputilo.",
    ],
    whyTitle: "Kial instali?",
    why: [
      "Ĝi malfermiĝas rekte de la hejma ekrano, kiel ajna apo.",
      "Plenekrane, sen la breto de la retumilo.",
      "Ĝi okupas preskaŭ neniom da spaco kaj ne bezonas apvendejon.",
    ],
    ui: {
      addHome: "Add to Home screen",
      installApp: "Install app",
      install: "Install",
      androidOther: ["New tab", "History", "Bookmarks"],
      iosAddHome: "Add to Home Screen",
      iosAdd: "Add",
      iosOther: ["Copy", "Add Bookmark"],
      cancel: "Cancel",
    },
  },
};
