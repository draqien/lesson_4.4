import './App.css'
import { 
  Header, 
  HeroBlock, 
  InfoBlock, 
  Footer,
  Counter
} from './components'

export const App = () => {
  return (
    <>
      <Header />
      <HeroBlock />
      <InfoBlock />
      <Counter />
      <Footer />
    </>
  )
}