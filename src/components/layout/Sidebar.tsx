'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Megaphone, Radio, PhoneIncoming,
  PhoneOutgoing, GraduationCap
} from 'lucide-react';

const navItems = [
  { href: '/dashboard',       label: 'Dashboard',       icon: LayoutDashboard },
  { href: '/campaigns',       label: 'Campaigns',        icon: Megaphone },
  { href: '/live-monitoring', label: 'Live Monitoring',  icon: Radio },
  { href: '/outbound-calls',  label: 'Outbound Calls',   icon: PhoneOutgoing },
  { href: '/inbound-calls',   label: 'Inbound Calls',    icon: PhoneIncoming },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div style={{ padding: '1.5rem 1.25rem', borderBottom: '1px solid #e5e7eb' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          <div style={{
            background: '#2563eb', borderRadius: '8px',
            width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <GraduationCap size={20} color="#fff" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: '#111827' }}>EduReach</div>
            <div style={{ fontSize: 11, color: '#6b7280' }}>Campaign Platform</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '1rem 0.75rem', flex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', padding: '0 0.5rem 0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Navigation
        </div>
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link key={href} href={href} style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.625rem 0.75rem', borderRadius: '8px',
                marginBottom: '2px',
                background: active ? '#eff6ff' : 'transparent',
                color: active ? '#2563eb' : '#4b5563',
                fontWeight: active ? 600 : 400,
                fontSize: 14,
                transition: 'all 0.15s',
              }}>
                <Icon size={18} />
                {label}
                {active && (
                  <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#2563eb' }} />
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid #e5e7eb' }}>
        <div style={{ fontSize: 12, color: '#9ca3af' }}>Education Domain v1.0</div>
      </div>
    </aside>
  );
}
