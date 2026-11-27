import { usePageMeta } from '../lib/usePageMeta'
import { Hero } from './home/Hero'
import { EvolutionOfFlavour } from './home/EvolutionOfFlavour'
import { ElevatedOptions, CulinaryCraft, PizzaChapter, DiningChapter, DrinksAndDessert, LifeAtEvo, FinalInvitation } from './home/chapters'
import { DishExplorer } from './home/DishExplorer'

export function HomePage() {
  usePageMeta(
    'EVO Bengaluru',
    'Independent website concept for EVO, an elevated vegetarian restaurant in Jayanagar, Bengaluru. Menu highlights, reservations and visit details.',
    '/',
  )
  return (
    <>
      <Hero />
      <EvolutionOfFlavour />
      <ElevatedOptions />
      <DishExplorer />
      <CulinaryCraft />
      <PizzaChapter />
      <DiningChapter />
      <DrinksAndDessert />
      <LifeAtEvo />
      <FinalInvitation />
    </>
  )
}
