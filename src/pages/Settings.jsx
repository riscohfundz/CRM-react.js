export default function Settings() {
  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 shadow rounded p-6">
      <h1 className="text-xl font-bold mb-4">Settings</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm">Company name</label>
          <input className="w-full px-3 py-2 border rounded bg-transparent" placeholder="Company name" />
        </div>
        <div>
          <label className="block text-sm">Timezone</label>
          <select className="w-full px-3 py-2 border rounded bg-transparent">
            <option>UTC</option>
            <option>Africa/Lagos</option>
          </select>
        </div>
      </div>
    </div>
  )
}
