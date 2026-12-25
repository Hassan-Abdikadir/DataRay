import type { LocalizedText } from "@/types";

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export const faqsData: FaqItem[] = [
  {
    question: {
      en: "Where is DataRay Technologies headquartered?",
      so: "Xaggee ku taallaa xarunta dhexe ee DataRay Technologies?",
    },
    answer: {
      en: "DataRay Technologies is headquartered in Hargeisa, Somaliland, serving organizations both regionally and internationally.",
      so: "Xarunta dhexe ee DataRay Technologies waxay ku taallaa Hargeysa, Somaliland, iyadoo u adeegta hay'adaha gudaha iyo kuwa caalamiga ah.",
    },
  },
  {
    question: {
      en: "What is DataRay Core?",
      so: "Waa maxay DataRay Core?",
    },
    answer: {
      en: "DataRay Core is our central management and intelligence platform designed to unify identity, multi-organization access, subscriptions, and analytics across all DataRay products.",
      so: "DataRay Core waa platform-ka dhexe ee maamulka iyo xogta, kaas oo mideeya aqoonsiga, hay'adaha, rukhsadaha, iyo falanqaynta badeecadaha DataRay.",
    },
  },
  {
    question: {
      en: "Can we adopt a single product like SomBill ERP or MaamulHR independently?",
      so: "Ma isticmaali karnaa hal badeecad oo keliya sida SomBill ERP ama MaamulHR?",
    },
    answer: {
      en: "Yes. Each DataRay product can be adopted independently while remaining ready to connect with other modules in the ecosystem as your organization grows.",
      so: "Haa. Badeecad kasta si madax-bannaan ayaa loo isticmaali karaa, iyadoo diyaar u ah inay ku xidhanto qaybaha kale marka shirkaddaadu korto.",
    },
  },
  {
    question: {
      en: "Do your products support both English and Somali?",
      so: "Badeecadahaagu ma taageeraan Ingiriisiga iyo Soomaaliga labadaba?",
    },
    answer: {
      en: "Yes. Bilingual English and Somali support is a core part of our design system and product architecture.",
      so: "Haa. Taageerada labada luuqadood ee Ingiriisiga iyo Soomaaliga waa qayb aasaasi ah oo ka mid ah naqshadayada.",
    },
  },
];
