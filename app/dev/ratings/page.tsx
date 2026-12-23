'use client';

import { useState } from 'react';
import CookComments, { RatingLine } from '@/components/recipe/CookComments';
import { RateDishView } from '@/components/recipe/RateDish';
import type { MyRating } from '@/hooks/useMyRating';
import type { RecipeRatings } from '@/lib/ratings';

/** The ratings pieces from made-up data; nothing is read or saved. */
const RATINGS: RecipeRatings = {
  count: 12,
  average: 4.6,
  comments: [
    { stars: 5, name: 'Example A', comment: 'Sample note. Used potato starch and it was still crisp.', date: '2026-12-20' },
    { stars: 4, name: null, comment: 'Sample note with no name.\nI would halve the gochujang for the children.', date: '2026-12-18' },
    { stars: 3, name: 'Example B', comment: 'Sample note. Mine needed five minutes longer.', date: '2026-12-11' },
  ],
};

function Slip({ start }: { start: MyRating | null }) {
  const [rating, setRating] = useState(start);
  return (
    <div className="max-w-[460px] rounded-[3px] border-t-2 border-teal bg-surface p-5 ring-1 ring-line">
      <p className="font-heading text-[22px] text-brown-dark">In your journal</p>
      <RateDishView
        rating={rating}
        saving={false}
        failed={false}
        onSave={async (next) => {
          setRating({ ...next, comment_status: 'pending' });
          return true;
        }}
      />
    </div>
  );
}

export default function RatingsLab() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <RatingLine ratings={RATINGS} />
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Slip start={null} />
        <Slip start={{ stars: 4, name: null, comment: null, comment_status: 'pending' }} />
        <Slip start={{ stars: 5, name: 'Example', comment: 'Hi', comment_status: 'pending' }} />
      </div>
      <CookComments ratings={RATINGS} />
    </div>
  );
}
