import type { Metadata } from 'next';

// The page is a client component and can't export metadata itself. The list
// lives in the visitor's browser, so there is nothing here to index.
export const metadata: Metadata = {
  title: "Shopping list · Nieves's Kitchen",
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
