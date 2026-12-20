export function Seal({id}:{id:number}){
 return <svg className="seal" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 {id===0 ? <>
 <path d="M38 29Q34 18 19 11Q18 24 36 27M40 28Q40 11 65 7Q57 23 40 28ZM39 31Q44 11 33 6M42 26Q60 24 63 32Q69 43 73 33Q73 27 68 30"/>
 {[[23,33],[36,34],[49,35],[28,45],[42,46],[55,47],[35,57],[49,59],[42,69]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="6.35"/><path d={'M'+(x-3.4)+' '+y+'q.4-2.8 3.2-3.3'} strokeWidth=".85"/></g>)}
 <path d="M14 42C10 42 9 48 12 50Q18 54 16 59T8 59Q7 56 10 56M24 15L36 25M45 22L58 13"/>
 </> : id===1? <>
 <ellipse cx="48" cy="44" rx="21" ry="26"/><ellipse cx="48" cy="44" rx="17.5" ry="22.5"/>
 <path d="M58 21Q44 10 24 13Q9 17 9 37Q9 62 43 69M31 12C9 14 6 56 29 65M39 13C15 16 12 60 37 68M48 16C24 15 16 61 42 69M13 23L18 24M10 36L14 37M11 46L15 47M17 56L20 57M23 28L28 29M20 40L25 41M21 50L26 51M25 60L30 61"/>
 <path strokeWidth="1" d="M36 28V60M42 23V65M48 22V66M54 23V65M60 28V60"/><circle cx="48" cy="43" r="3" fill="currentColor"/>
 </>:id===2? <>
 <path d="M20 74V35C20 27 27 27 27 20L28 7H38L39 20C39 27 46 27 46 35V74ZM28 11H38M28 16H38M20 37H46M20 61H46M20 65H46M25 32L29 25M24 69V71M52 37Q48 58 60 58T68 37ZM60 58V72M53 73Q60 70 67 73M52 46H68"/>
 <path d="M33 42L39 49 33 56 27 49ZM33 45V53M58 49Q54 49 56 53" strokeWidth="1.2"/>
 </>:<>
 <path d="M6 53V23H49V57H26M12 57H6V53M49 33H61L72 45V57H66M49 57H53M54 37H60L67 45H54ZM6 50H49M27 60H45"/>
 <circle cx="19" cy="57" r="6.6"/><circle cx="60" cy="57" r="6.6"/><circle cx="19" cy="57" r="2"/><circle cx="60" cy="57" r="2"/>
 <path d="M34 14H62M51 9H66M14 65H4M69 65H39M23 45V36Q23 35 25 33V28H29V33L31 36V45ZM15 30V42M39 30V42M69 50H72"/>
 </>}
 </svg>
}
