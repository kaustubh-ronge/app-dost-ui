import ServicesParent from './_components/ServicesParent';

export default function ServicesPage() {
  return (
    <div className="px-10 min-h-screen">
      <div className="fixed inset-0 bg-grid-slate-100 mask-[linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
      <ServicesParent />
    </div>
  );
}