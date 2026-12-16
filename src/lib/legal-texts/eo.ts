import type { Doc } from "../legal";

export const legalEo: { privacy: Doc; terms: Doc } = {
  privacy: {
    title: "Privateca politiko",
    intro:
      "Indie Birthday estas eta persona kajero de naskiĝtagoj. Ĉi tiu politiko klarigas, per simplaj vortoj, kiujn datumojn la apo konservas, por kio, kaj kiel vi povas forigi ilin.",
    blocks: [
      {
        h: "1. Kion ni konservas",
        list: [
          "El via Google-konto: vian retpoŝtadreson kaj la bazajn profilajn datumojn, kiujn Google sendas dum la ensaluto (nomo kaj foto). Ni uzas nur la retpoŝtadreson kaj la kontan identigilon, por ke vi povu ensaluti.",
          "Kion vi diras pri vi mem: vian naskiĝtagon (por la retronombrado), nomon aŭ kromnomon kaj la koloron de la kuko.",
          "Viajn preferojn pri lingvo kaj etoso.",
          "La naskiĝtagojn, kiujn vi aldonas: nomon, tagon, monaton kaj, laŭvole, jaron, koloron de la karto, rilaton, donacideojn kaj WhatsApp-numeron.",
        ],
      },
      {
        h: "2. Por kio ni uzas ilin",
        p: [
          "Nur por ke la apo funkciu: montri viajn naskiĝtagojn, kalkuli la tagojn, prepari la presotan kalendaron kaj memori viajn preferojn. Ni ne uzas viajn datumojn por reklamoj, ne kreas profilojn kaj nek vendas nek dividas datumojn kun aliaj por komercaj celoj.",
        ],
      },
      {
        h: "3. Kiu vidas viajn datumojn",
        p: [
          "Ĉiu konto vidas nur siajn proprajn naskiĝtagojn. La datumbazo uzas sekurecajn regulojn je vica nivelo (RLS), kiuj malhelpas, ke unu konto legu aŭ ŝanĝu la datumojn de alia.",
        ],
      },
      {
        h: "4. Kie la datumoj estas konservataj",
        list: ["Supabase: datumbazo kaj ensaluto.", "Vercel: gastigado de la retejo.", "Google: aŭtentigo. Nuntempe, ensaluti per Google estas la sola maniero aliri la apon."],
        p: ["Tiuj servoj povas konservi datumojn ekster via lando, laŭ siaj propraj politikoj pri sekureco kaj privateco."],
      },
      {
        h: "5. Kuketoj kaj konservado en la retumilo",
        p: [
          "La apo uzas nek reklamajn kuketojn nek analizilojn. Ĝi konservas en via retumilo nur la necesan: vian seancon, la elektitan lingvon (la kuketo \"lang\") kaj la etoson (loka konservado).",
        ],
      },
      {
        h: "6. Datumoj de aliaj homoj",
        p: [
          "Kiam vi aldonas naskiĝtagojn, vi konservas informojn pri aliaj homoj, ekzemple nomon, daton kaj WhatsApp-numeron. Uzu la apon por personaj celoj kaj aldonu nur tion, kion tiuj homoj volonte vidus notita. La WhatsApp-butono malfermas babilejon en WhatsApp nur kiam vi tuŝas ĝin.",
        ],
      },
      {
        h: "7. Kiom longe",
        p: ["Dum via konto ekzistas. Forigita naskiĝtago tuj malaperas el la datumbazo. Forigo de la konto forviŝas ĉion."],
      },
      {
        h: "8. Viaj rajtoj",
        p: [
          "Vi povas vidi, korekti kaj forigi viajn datumojn iam ajn en la apo. En Agordoj, \"Forigi mian konton\" definitive forviŝas vian konton kaj ĉiujn viajn naskiĝtagojn.",
        ],
      },
      { h: "9. Ŝanĝoj", p: ["Se ĉi tiu politiko ŝanĝiĝos, la dato supre de la paĝo estos ĝisdatigita."] },
    ],
  },
  terms: {
    title: "Uzkondiĉoj",
    intro: "Uzante Indie Birthday, vi akceptas ĉi tiujn kondiĉojn. Ili estas intence mallongaj.",
    blocks: [
      {
        h: "1. La servo",
        p: [
          "Indie Birthday estas senpaga apo por noti naskiĝtagojn, vidi kiom restas ĝis ĉiu kaj presi kalendaron. Ĝi estas proponata tia, kia ĝi estas, de sendependa projekto, kaj povas ŝanĝiĝi, ne esti disponebla aŭ ĉesi.",
        ],
      },
      {
        h: "2. Via konto",
        p: ["Nuntempe, Google-konto estas la sola maniero ensaluti en la apon. Vi respondecas pri ĉio, kio okazas en via konto. Tenu la aliron al via Google-konto sekura."],
      },
      {
        h: "3. Taŭga uzo",
        list: [
          "Uzu la apon por personaj celoj.",
          "Aldonu datumojn de aliaj homoj kun prudento kaj respekto al ilia privateco.",
          "Ne provu aliri datumojn de aliaj kontoj, troŝarĝi la servon aŭ uzi ĝin por io kontraŭleĝa.",
        ],
      },
      {
        h: "4. Viaj datumoj",
        p: ["Kion vi aldonas, restas via. Vi povas forigi naskiĝtagojn aŭ vian konton iam ajn. Vidu la Privatecan politikon por detaloj."],
      },
      {
        h: "5. Neniu garantio",
        p: [
          "Ni klopodas, ke la apo bone funkciu, sed ni ne garantias, ke ĝi ĉiam estos disponebla aŭ senerara. Ni ne respondecas pri forgesitaj naskiĝtagoj, mankantaj memorigoj aŭ perdo de datumoj. Por gravaj datoj, presita rezerva kalendaro estas bona ideo.",
        ],
      },
      { h: "6. Fermo de kontoj", p: ["Kontoj uzataj por misuzo aŭ kontraŭ ĉi tiuj kondiĉoj povas esti suspenditaj aŭ forigitaj."] },
      {
        h: "7. Ŝanĝoj",
        p: ["Ĉi tiuj kondiĉoj povas esti ĝisdatigitaj. La dato supre montras la validan version, kaj daŭre uzi la apon signifas akcepti ĝin."],
      },
    ],
  },
};
