'use client';

import DishRow from '@/components/home/DishRow';
import { useRecipes } from '@/hooks/useRecipes';
import { ramadanSections } from '@/lib/ramadan';

/** The four lists, each laid out like "First time cooking?" on home. */
export default function RamadanLists() {
  const { data: recipes = [] } = useRecipes();
  return ramadanSections(recipes).map(({ id, title, intro, dishes }) => (
    <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-[calc(var(--nav-h)+1rem)] pt-12 sm:pt-16 md:grid md:grid-cols-12 md:gap-10">
      <div className="md:col-span-4">
        <h2 id={`${id}-heading`} className="font-heading font-normal text-[clamp(2rem,3.4vw,2.8rem)] leading-tight text-brown-dark text-balance">{title}</h2>
        <p className="mt-2 max-w-[34ch] font-body text-[16px] leading-relaxed text-brown-medium">{intro}</p>
      </div>
      <ul className="mt-6 border-t border-brown-dark md:col-span-8 md:mt-2">
        {dishes.map(({ recipe, why }) => <DishRow key={recipe.id} recipe={recipe} why={why} />)}
      </ul>
    </section>
  ));
}
