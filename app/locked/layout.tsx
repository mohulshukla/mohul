import Navbar from '../../components/Navbar';

export default function LockedLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar backgroundColor="black" />
      {children}
    </>
  );
} 