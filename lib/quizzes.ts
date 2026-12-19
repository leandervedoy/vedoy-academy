export type QuizQuestion={question:string;options:string[];correct:number;explanation:string};
export const quizzes:Record<string,QuizQuestion[]>={
 "trygg-pc-start":[
 {question:"Hvor finner du dokumenter og mapper på PC-en?",options:["Filutforsker","Kalkulator","Nettleser"],correct:0,explanation:"Filutforsker brukes til å finne og organisere mapper og filer."},
 {question:"Hva gjør du når en ukjent nettside påstår at PC-en har virus?",options:["Installerer programmet den tilbyr","Lukker siden og ber en trygg person om hjelp","Skriver inn passordet"],correct:1,explanation:"Ikke installer ukjent programvare fra en skremmende melding."},
 {question:"Hva gjør oppdateringer?",options:["Sletter alltid dokumentene","Gjør alle nettsider gratis","Retter feil og bidrar til bedre sikkerhet"],correct:2,explanation:"Oppdateringer kan rette sikkerhetshull og feil."}],
 "iphone-grunnkurs":[
 {question:"Hvilken app bruker du for å koble til Wi-Fi?",options:["Kamera","Innstillinger","Bilder"],correct:1,explanation:"Du finner Wi-Fi under Innstillinger."},
 {question:"Hva bør du sjekke før du deler et bilde?",options:["At mottakeren er riktig","At skjermen er lysest mulig","At Bluetooth er av"],correct:0,explanation:"Kontroller bildet og hvem som skal motta det."},
 {question:"Hva beskytter telefonen best?",options:["Å slå av oppdateringer","Å dele skjermkoden","Å bruke skjermlås og installere oppdateringer"],correct:2,explanation:"Skjermlås og oppdateringer er gode grunnleggende tiltak."}],
 "android-grunnkurs":[
 {question:"Hvordan åpner du hurtiginnstillingene?",options:["Dra ned fra toppen","Trykk på Kamera","Trykk på av/på-knappen to ganger"],correct:0,explanation:"Dra ned fra toppen for å se hurtiginnstillinger."},
 {question:"Hva bør du sjekke før du sletter bilder?",options:["Om skjermen er lys nok","Om sikkerhetskopiering er aktivert","Om telefonen er i flymodus"],correct:1,explanation:"Sikkerhetskopi kan hjelpe deg å bevare viktige bilder."},
 {question:"Hvor bør du normalt installere apper?",options:["Fra en tilfeldig SMS","Fra en pop-up","Fra en kilde du stoler på, for eksempel Play Butikk"],correct:2,explanation:"Unngå å installere ukjente apper fra tilfeldige lenker."}],
 "unngaa-nettsvindel":[
 {question:"En SMS ber deg om å oppgi BankID-koder. Hva gjør du?",options:["Svarer med koden","Stopper og deler ingen kode","Trykker på lenken for å sjekke"],correct:1,explanation:"BankID-koder og passord skal ikke deles i meldinger."},
 {question:"Hvordan kontrollerer du en mistenkelig melding fra banken?",options:["Bruker bankens offisielle side eller app","Bruker lenken i meldingen","Ringer nummeret i meldingen"],correct:0,explanation:"Finn kontaktveien uavhengig av den mistenkelige meldingen."},
 {question:"Hva gjør du om du har delt kortinformasjon på en svindelside?",options:["Venter en uke","Sletter meldingen og gjør ingenting","Kontakter banken straks"],correct:2,explanation:"Rask kontakt med banken kan begrense skaden."}]
};
