import { Bell, Search, Moon, Sun, Menu } from 'lucide-react'

function Header({ onToggleDarkMode, isDarkMode }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn">
          <Menu size={20} />
        </button>
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="搜索数据..." />
        </div>
      </div>

      <div className="header-right">
        <button className="header-btn" onClick={onToggleDarkMode}>
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="header-btn notification">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>
        <div className="header-date">
          <span>{new Date().toLocaleDateString('zh-CN', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      <style>{`
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
          gap: 16px;
          flex-wrap: wrap;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 16px;
          flex: 1;
        }

        .menu-btn {
          display: none;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--bg-secondary);
          color: var(--text-primary);
          cursor: pointer;
          align-items: center;
          justify-content: center;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text-secondary);
          width: 100%;
          max-width: 320px;
        }

        .search-box input {
          flex: 1;
          border: none;
          background: transparent;
          outline: none;
          color: var(--text-primary);
          font-size: 14px;
        }

        .search-box input::placeholder {
          color: var(--text-secondary);
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .header-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          position: relative;
        }

        .header-btn:hover {
          background: var(--bg-primary);
          color: var(--text-primary);
        }

        .notification-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          width: 18px;
          height: 18px;
          background: var(--danger);
          color: white;
          border-radius: 50%;
          font-size: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .header-date {
          padding: 10px 16px;
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text-secondary);
          font-size: 14px;
        }

        @media (max-width: 768px) {
          .menu-btn {
            display: flex;
          }

          .search-box {
            max-width: 200px;
          }

          .header-date {
            display: none;
          }
        }
      `}</style>
    </header>
  )
}

export default Header
