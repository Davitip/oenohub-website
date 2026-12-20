import type { Lang } from '@/i18n/LanguageContext';import type credits from '@/lib/farmImages.json'
type Copy = Record<Lang,string>
type PlatformId = 'vineai' | 'agroai'
type Slide = { label: Copy; text: Copy; photo: string; video?: string; credit?: keyof typeof credits }
type Platform = {
  id: PlatformId; name: string; topic: Copy; body: Copy; destination: Copy; examples: Copy; slides: Slide[]
}
export const platforms: Platform[] = [
  {
    id: 'vineai', name:'VineAI', topic:{ka:'ვენახის მართვა',en:'Vineyard management'},
    body: {
      ka:'დააკვირდი ვაზის ზრდას სატელიტიდან, შეამოწმე ფოთლის ფოტო და ნახე, როგორ იცვლება დაავადებების რისკი ამინდის მიხედვით.',
      en:'Follow vine growth by satellite, check a photo of a leaf and see how the weather affects disease risk across your vineyard.',
    },
    destination:{ka:'https://www.vineai.ge/',en:'https://www.vineai.ge/en/'},
    examples:{ka:'VineAI-ის ფუნქციები',en:'VineAI features'},
    slides:[
      {label:{ka:'ვენახი',en:'Vineyard'},photo:'vineyard.webp',
        text:{ka:'თითოეული ნაკვეთისთვის შეინახე სამუშაოების ჩანაწერები და სეზონის ხარჯები.',en:'Keep a record of fieldwork and seasonal costs for each vineyard parcel.'}},
      {label:{ka:'სატელიტი',en:'Satellite'},photo:'ndvi.webp',
        text:{ka:'NDVI რუკაზე ფერები ვაზის ზრდაში განსხვავებებს აჩვენებს. შეარჩიე უბანი, რომელსაც ადგილზე დაათვალიერებ.',en:'Colour differences on an NDVI map highlight variations in plant growth. Use them to choose where to inspect the vines.'}},
      {label:{ka:'ფოთოლი',en:'Leaf scan'},photo:'leafscan.jpg',video:'leafscan.mp4',
        text:{ka:'ფოთლის ფოტოზე VineAI დაავადების შესაძლო ნიშნებს ეძებს. შედეგი სპეციალისტთან გადაამოწმე.',en:'VineAI looks for possible signs of disease in a leaf photo. Confirm the result with an agronomist.'}},
      {label:{ka:'რისკი',en:'Risk'},photo:'risk.jpg',video:'risk.mp4',
        text:{ka:'რვადღიანი პროგნოზი აჩვენებს, როდის იზრდება ვაზის ჭრაქის, ნაცრისა და ნაცრისფერი სიდამპლის რისკი.',en:'The eight-day forecast highlights when downy mildew, powdery mildew or grey mould risk may rise.'}},
    ],
  },
  {
    id:'agroai', name:'AgroAI', topic:{ka:'სხვადასხვა კულტურის მოვლა',en:'Managing multiple crops'},
    body:{
      ka:'მონიშნე ნაკვეთები რუკაზე. შეადარე ამინდი, ნიადაგის ტენიანობა და წყლის საჭიროება, რომ თითოეულ კულტურას სამუშაოები დროულად დაუგეგმო.',
      en:'Map your fields and compare local weather, soil moisture and water needs to plan work for each crop.',
    },
    destination:{ka:'https://www.agroai.ge/',en:'https://www.agroai.ge/?hl=en'},
    examples:{ka:'კულტურის მაგალითები',en:'Crop examples'},
    slides:[
      {label:{ka:'ჩაი',en:'Tea'},photo:'ge-tea-woman.webp',credit:'ge-tea-woman',
        text:{ka:'გურიაში ჩაის კრეფის დასაგეგმად შეადარე უახლოესი დღეების ნალექისა და ტემპერატურის პროგნოზი.',en:'Compare rainfall and temperature forecasts to plan the next tea harvest in Guria.'}},
      {label:{ka:'თხილი',en:'Hazelnut'},photo:'ge-hazelnut.webp',credit:'ge-hazelnut',
        text:{ka:'თხილის ბაღში შეამოწმე დაავადების რისკი და დაგეგმე, რომელი ნაკვეთი მოინახულო პირველად.',en:'Review disease risk across hazelnut plots and decide which one to visit first.'}},
      {label:{ka:'ვაშლი',en:'Apple'},photo:'ge-orchard.webp',credit:'ge-orchard',
        text:{ka:'რაჭაში ვაშლის ბაღისთვის ნახე წყლის ბალანსი და შეაფასე, როდის დასჭირდება ნაკვეთს მორწყვა.',en:'Check the water balance for an apple orchard in Racha and estimate when it may need irrigation.'}},
      {label:{ka:'მანდარინი',en:'Mandarin'},photo:'ge-mandarin.webp',credit:'ge-mandarin',
        text:{ka:'მანდარინის ბაღში დააკვირდი ტენიანობასა და ნალექს. მოსალოდნელი ამინდის მიხედვით დაგეგმე კრეფა.',en:'Check humidity and expected rainfall in a mandarin orchard when planning the harvest.'}},
    ],
  },
]
