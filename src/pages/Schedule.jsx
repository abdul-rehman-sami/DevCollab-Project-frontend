import Slidebar from "../components/Slidebar";

function Schedule() {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Left menu */}
      <Slidebar />

      {/* Main area */}
      <main className="flex-1 min-w-0 p-8">
        <h1 className="text-3xl font-bold text-darkblue">Schedule</h1>
      </main>
    </div>
  );
}

export default Schedule;
