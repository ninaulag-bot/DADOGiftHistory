import { Search, Bookmark, Bell, User, Menu } from 'lucide-react';

const ICON_COLOR = 'var(--taupe, #A89582)';

export function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 w-full flex flex-col"
      style={{ backgroundColor: 'var(--surface-page, #FAF8F5)' }}>
      {/* Top tier: Logo + Icons */}
      <div
        className="flex items-center justify-between w-full"
        style={{
          padding: '20px 32px',
          borderBottom: '0.5px solid #D8CEC1',
        }}>
        {/* Logo — Cormorant Garamond, H2 size (24px) */}
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '24px',
            fontWeight: 400,
            color: 'var(--Text-Headings, #080E16)',
            fontStyle: 'normal',
          }}>
          DADO
        </span>

        {/* Right — 5 icons */}
        <div
          className="flex items-center justify-end gap-8"
          style={{
            gap: 'var(--Scale-900, 40px)',
          }}>
          <button
            type="button"
            className="p-2 transition-opacity hover:opacity-70"
            aria-label="Search"
            style={{ color: ICON_COLOR }}>
            <Search className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className="p-2 transition-opacity hover:opacity-70"
            aria-label="Saved"
            style={{ color: ICON_COLOR }}>
            <Bookmark className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className="relative p-2 transition-opacity hover:opacity-70"
            aria-label="Notifications"
            style={{ color: ICON_COLOR }}>
            <Bell className="h-5 w-5" strokeWidth={1.5} />
            <span
              className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            className="p-2 transition-opacity hover:opacity-70"
            aria-label="Profile"
            style={{ color: ICON_COLOR }}>
            <User className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className="p-2 transition-opacity hover:opacity-70"
            aria-label="Menu"
            style={{ color: ICON_COLOR }}>
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </nav>
  );
}
