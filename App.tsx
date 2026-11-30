import { useCallback, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Booking from './components/Booking'
import { About, Services, Gallery, Team, Reviews, Contact, Footer } from './components/Sections'
export default function App() {
  const [open, setOpen] = useState(false), [svc, setSvc] = useState<string | undefined>()
  const book = (id?: string) => { setSvc(id); setOpen(true) }
  const close = useCallback(() => setOpen(false), [])
  return (<>
    <Header onBook={() => book()} />
    <main><Hero onBook={() => book()} /><About /><Services onBook={book} /><Gallery /><Team /><Reviews /><Contact /></main>
    <Footer />
    <Booking open={open} service={svc} onClose={close} />
  </>)
}
