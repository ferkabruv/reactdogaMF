import { Fejlec } from "./Components/Fejlec"
import { Lablec } from "./Components/Lablec"
import { HouseCard } from "./Components/HouseCard"

function App() {


  return (
    <main>
      <Fejlec />
      <HouseCard title="Családi ház a rózsadombon" location="Budapest II. ker" isNew={true} price={250000000} features={["panoráma", "garázs", "kert"]} />
      <HouseCard title="Tégla lakás Belvárosban" location="Szeged belváros" isNew={false} price={49500000} features={["erkély", "lift", "tégla"]} />
      <HouseCard title="Nyaraló a Balatonnál" location="Balatonfüred" isNew={false} price={72000000} features={["medence", "terasz", "panoráma"]} />
      <HouseCard title="Új építésű ikerház" location="Debrecen" isNew={true} price={98000000} features={["dupla garázs", "kert", "napelem"]} />
      <HouseCard title="Felújított polgári lakás" location="Pécs belváros" isNew={false} price={62000000} features={["galéria", "erkély", "nagy belmagasság"]} />
      <HouseCard title="Kertes ház a hegyekben" location="Visegrád" isNew={false} price={87000000} features={["kandalló", "panoráma", "pince"]} />
      <HouseCard title="Modern okosotthon" location="Győr-Ménfőcsanak" isNew={true} price={125000000} features={["okosvezérlés", "garázs", "kert"]} />
      
      <Lablec />
    </main>
  )
}

export default App
