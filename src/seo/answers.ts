import fieldGuides from './fieldGuides.json'
import type { CompanyId } from '@/lib/companies'

type Answer = {
  url: string
  enUrl?: string
  ka: [string, string, string]
  en: [string, string, string]
}

// Only use first-party resources that readers can follow from the visible answer.
export const answers:Record<CompanyId,Answer> = {
  vineai: {
    url:'https://www.vineai.ge/guides/nwa-tankhmoba',
    ka:['როგორ მოვემზადო ახალი ვენახის გაშენებისთვის?', 'VineAI-ის გზამკვლევი განმარტავს ღვინის ეროვნული სააგენტოს თანხმობის პროცედურას. ნაკვეთის შეძენამდე ან ნერგების შეკვეთამდე გადაამოწმეთ, რა მოთხოვნები ვრცელდება თქვენს ადგილმდებარეობასა და დაგეგმილ ფართობზე.', 'ვენახის გაშენების გზამკვლევი'],
    en:['How do I prepare to plant a vineyard in Georgia?', 'VineAI explains the National Wine Agency consent process. Before buying a plot or ordering vines, check which requirements apply to its location and the area you plan to plant.', 'Vineyard planting guide in Georgian'],
  },
  agroai: {
    url:'https://www.agroai.ge/crops',
    ka:['როგორ დავგეგმო მორწყვა სხვადასხვა კულტურისთვის?', 'AgroAI-ში ჯერ მიუთითეთ ნაკვეთის კულტურა და ზრდის ეტაპი. მორწყვის დროის შესარჩევად შეადარეთ მოსალოდნელი ნალექი და ნიადაგის ტენიანობა. ერთი და იმავე მეურნეობის ორ ნაკვეთს შეიძლება სხვადასხვა გრაფიკი დასჭირდეს.', 'კულტურების კატალოგი'],
    en:['How can I plan irrigation across different crops?', 'Start with the crop and growth stage for each plot in AgroAI. Compare forecast rain with soil moisture in the field before scheduling irrigation. Two plots on the same farm may need different schedules.', 'Browse crops'],
  },
  oeno: {
    url:'https://oeno.ge/catalog',
    ka:['სად ვიპოვო ღვინის საფუარი და მისი ტექნიკური აღწერა?', 'Oeno.ge-ის ღვინის კატალოგში აირჩიეთ ფერმენტაციის საფუარი. ღვინის სასურველი სტილის მიხედვით შეადარეთ შტამების არომატული პროფილი და სამუშაო ტემპერატურა. შეკვეთამდე დააზუსტეთ შეფუთვის ზომა და მარაგი.', 'ღვინის პროდუქტების კატალოგი'],
    en:['Where can I compare wine yeasts in Georgia?', 'Select fermentation yeasts in the Oeno.ge wine catalogue. Compare the aroma profile and working temperature of each strain for the wine style you want. Confirm pack size and availability before ordering.', 'Wine product catalogue'],
  },
  filtrox: {
    url:'https://filtrox.ge/products/fibrafix-af/', enUrl:'https://filtrox.ge/en/products/fibrafix-af/',
    ka:['როგორ წავიკითხო FIBRAFIX AF-ის ცხრილი?', 'FILTROX-ის ფირფიტებზე მიკრომეტრებში მითითებული შეკავების დიაპაზონი ნაწილაკების ზომას ეხება. მაგალითად, AF 71-ისთვის მითითებულია 1,5–3,0 მკმ. ცხრილში წყლის გამტარობის მაჩვენებლით ღვინის ფილტრაციის ზუსტ სიჩქარეს ვერ განსაზღვრავთ.', 'FIBRAFIX AF-ის მახასიათებლები'],
    en:['How do I read the FIBRAFIX AF table?', 'The retention range in micrometres describes particle size. For example, FILTROX lists 1.5–3.0 µm for AF 71. Water permeability is measured under test conditions and cannot predict the exact rate at which your wine will pass through the sheet.', 'FIBRAFIX AF specifications'],
  },
  vidrala:{
    url:'https://www.vidrala.ge/catalog?category=wine',enUrl:'https://www.vidrala.ge/catalog?category=wine&hl=en',
    ka:['სად შევადარო ღვინის მინის ბოთლები საქართველოში?', 'Vidrala-ს ქართულ კატალოგში მოძებნეთ ღვინის ბოთლები და ჩაინიშნეთ მოდელის კოდი. ფასის ან ნიმუშის მოთხოვნისას მიუთითეთ ფერი და რაოდენობა. ცქრიალა ღვინისთვის შეარჩიეთ შესაბამისი კატეგორიის ბოთლი და დააზუსტეთ დასაშვები წნევა.', 'ღვინის ბოთლების მოდელები'],
    en:['Where can I compare glass wine bottles in Georgia?', 'Browse the Georgian Vidrala catalogue and note each model code. Include colour and quantity when requesting a sample or a price. For sparkling wine, use the dedicated category and confirm the pressure rating.', 'Wine bottle models'],
  },
  portugaliacork:{
    url:'https://www.portugaliacork.ge/product/natural',
    ka:['რას შევადარო ბუნებრივი საცობის ზომა?', 'Portugalia Cork-ის ბუნებრივი საცობის სიგრძე და დიამეტრი შეადარეთ ბოთლის ყელის შიდა პროფილს. თუ ორ სხვადასხვა ბოთლს იყენებთ, მომწოდებელს ორივე ნახაზი გაუგზავნეთ და ჩამოსხმის ხაზზე ორივე კომბინაცია გამოსცადეთ.', 'ბუნებრივი კორპის საცობები'],
    en:['How do I check the size of a natural cork?', 'Compare the length and diameter of a Portugalia Cork closure with the internal neck profile of the bottle. If you use two bottle designs, send both drawings to the supplier and trial each combination on the bottling line.', 'Natural cork range'],
  },
  agglotap:{
    url:'https://www.agglotap.ge/#products',
    ka:['რომელი ტიპის საცობი მოვითხოვო ცქრიალა ღვინისთვის?', 'AggloTap-ის ასორტიმენტში მოძებნეთ ცქრიალა ღვინისთვის განკუთვნილი საცობი. კონსულტაციისას მიუთითეთ მოსალოდნელი წნევა, ბოთლის ყელის ზომები და დამხუფავი დანადგარის მოდელი. სერიული შეკვეთის წინ მოითხოვეთ ნიმუში.', 'AggloTap-ის პროდუქცია'],
    en:['Which closure should I ask about for sparkling wine?', 'Look for a sparkling wine closure in the AggloTap range. Share the expected pressure, bottle neck dimensions and corker model with the supplier. Request a sample for a trial before ordering the full batch.', 'AggloTap range'],
  },
  winelens:{
    url:'https://www.winelens.ge/delivery',enUrl:'https://www.winelens.ge/en/delivery',
    ka:['ვინ მოამზადებს ღვინის შეკვეთებს თბილისში ან ბათუმში?', 'WineLens აერთიანებს ღვინის შენახვას, შეკვეთის მიხედვით ბოთლების შერჩევას, შეფუთვასა და გაგზავნას. მაგალითად, შერეული ყუთისთვის მოამზადეთ თითოეული ღვინის კოდი, ბოთლების რაოდენობა და მიმღების მისამართი.', 'შეკვეთის მიწოდება'],
    en:['Who can fulfil wine orders in Tbilisi or Batumi?', 'WineLens combines wine storage with picking, packing and dispatch. For a mixed case, prepare a list of wine codes, the number of bottles of each wine and the delivery address.', 'Order delivery'],
  },
  primelogistics:{
    url:'https://www.primelogistics.ge/#calc',
    ka:['როგორ დავთვალო სასმლის გადასაზიდი პალეტები?', 'Prime Logistics Group ღვინოს, ლუდსა და სპირტიან სასმელებს პალეტებით ეზიდება. კალკულატორში შეიყვანეთ ყუთის გარე ზომები და რაოდენობა. პალეტის ფორმატისა და სიმაღლის არჩევის შემდეგ გადაამოწმეთ წონა გადამზიდავთან.', 'პალეტების კალკულატორი'],
    en:['How many pallets will my beverage shipment need?', 'Prime Logistics Group transports wine, beer and spirits on pallets. Enter the external carton dimensions and case count in the calculator. After choosing a pallet format and height, confirm the weight with the carrier.', 'Pallet calculator'],
  },
  winehub:{
    url:'https://oenohub.ge/contact/?stage=distribution&business=winehub',enUrl:'https://oenohub.ge/en/contact/?stage=distribution&business=winehub',
    ka:['როგორ შევთავაზო Wine Hub-ს ღვინო დისტრიბუციისთვის?', 'OenoHub-ის საკონტაქტო ფორმით გაგზავნეთ მოკლე შეთავაზება Wine Hub-ისთვის. მიუთითეთ რომელ რეგიონში გსურთ გაყიდვა, რომელ ობიექტებშია ღვინო უკვე წარმოდგენილი და რა რაოდენობის მიწოდება შეგიძლიათ ყოველთვიურად.', 'Wine Hub-თან დაკავშირება'],
    en:['How do I propose a wine for distribution through Wine Hub?', 'Use the OenoHub contact form to send Wine Hub a short proposal. Include the target region, existing sales outlets and the volume your winery can supply each month.', 'Contact Wine Hub'],
  },
  gs:{
    url:'https://gs.consulting/#services',
    ka:['ვინ დამეხმარება დისტილერიის დაპროექტებაში?', 'Global Spirits Consulting თბილისში მუშაობს დისტილერიის პროექტებზე, რეცეპტურასა და ხარისხის კონტროლზე. ახალი საწარმოსთვის დაასახელეთ სასმლის ტიპი, ნედლეული და წლიური წარმადობა. მოქმედ საწარმოში აღწერეთ კონკრეტული ეტაპი, რომლის გაუმჯობესებაც გსურთ.', 'საკონსულტაციო მომსახურება'],
    en:['Who can help me plan a distillery in Georgia?', 'Tbilisi-based Global Spirits Consulting works on distillery design, recipe development and quality control. For a new facility, specify the spirit, raw material and annual capacity. For an existing plant, identify the step you want to improve.', 'Consulting services'],
  },
}

export function answerFor(id:string,lang:'ka'|'en'){
  if(!Object.hasOwn(answers,id))return null
  const entry=answers[id as CompanyId]
  const [question,answer,label]=entry[lang]
  return {question,answer,label,url:lang==='en'&&entry.enUrl?entry.enUrl:entry.url}
}

export function fieldGuideFor(id:string, lang:'ka'|'en'){
  if (!Object.hasOwn(fieldGuides, id)) return null
  return fieldGuides[id as keyof typeof fieldGuides][lang]
}
