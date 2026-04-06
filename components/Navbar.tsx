export default function Navbar() {
  return (
    <div className="w-full flex justify-between items-center px-6 py-4 bg-white shadow">
      <h1 className="font-bold text-lg">AI Dashboard</h1>

      <div className="flex gap-4">
        <a href="/">Home</a>
        <a href="/upload">Upload</a>
        <a href="/dashboard">Dashboard</a>
      </div>
    </div>
  );
}