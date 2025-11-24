export default function Loader({ text='Loading...' }) {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="text-center">
        <div className="animate-spin border-4 border-slate-300 border-t-transparent rounded-full w-12 h-12 mx-auto"></div>
        <p className="mt-4 text-slate-600">{text}</p>
      </div>
    </div>
  );
}
