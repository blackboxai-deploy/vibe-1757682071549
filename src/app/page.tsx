export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="text-center space-y-8 max-w-2xl mx-auto">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-gray-900 tracking-tight sm:text-7xl">
            Hello World!
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed sm:text-2xl">
            Welcome to your Next.js application
          </p>
        </div>
        
        <div className="space-y-4">
          <p className="text-gray-500 text-lg">
            This is a simple Hello World page built with:
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 text-gray-700">
              ⚡ Next.js 15
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 text-gray-700">
              🎨 Tailwind CSS
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 text-gray-700">
              📱 Responsive Design
            </span>
          </div>
        </div>

        <div className="pt-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full shadow-lg">
            <span className="text-2xl">🚀</span>
          </div>
          <p className="mt-4 text-gray-500">
            Your application is ready to go!
          </p>
        </div>
      </div>
    </main>
  )
}