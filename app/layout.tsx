import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'thriftwithizzy — Pre-loved. Re-loved.', description: 'Step inside thriftwithizzy. A virtual walk-in thrift store for pieces with another story to tell.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
