export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div id="content" className="page-enter flex flex-1 flex-col">
      {children}
    </div>
  );
}
