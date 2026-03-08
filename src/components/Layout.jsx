import ThemeToggle from "./ThemeToggle";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-brand-white to-red-100 dark:from-brand-black dark:to-gray-900 text-brand-red dark:text-brand-red">
      <header className="smartguide-header">SmartGuide IoT</header>
      <main className="flex-grow flex items-center justify-center">
        {children}
      </main>
      <footer className="smartguide-footer">
        © 2026 SmartGuide IoT
        <div className="mt-2">
          <ThemeToggle />
        </div>
      </footer>
    </div>
  );
}
