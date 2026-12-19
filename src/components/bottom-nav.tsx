import { Link, useMatchRoute } from "@tanstack/react-router";
import { Home, Camera, Clock, User, Plus } from "lucide-react";

const tabs = [
  { to: "/home", label: "باغچه", Icon: Home },
  { to: "/diagnose", label: "تشخیص", Icon: Camera },
  { to: "/add-plant", label: "افزودن", Icon: Plus },
  { to: "/reminders", label: "یادآور", Icon: Clock },
  { to: "/profile", label: "پروفایل", Icon: User },
] as const;

export function BottomNav() {
  const matchRoute = useMatchRoute();
  return (
    <nav
      aria-label="منوی اصلی"
      className="fixed inset-x-0 bottom-[calc(12px+env(safe-area-inset-bottom,0px))] z-40 mx-auto w-[calc(100%-1.5rem)] max-w-[384px]"
    >
      <ul className="glass-nav flex items-stretch justify-between rounded-[30px] px-2 py-1.5">
        {tabs.map(({ to, label, Icon }) => {
          const active = matchRoute({ to, fuzzy: false });
          const isAdd = to === "/add-plant";
          return (
            <li key={to} className="flex-1">
              <Link
                to={to}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                title={label}
                className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-[24px] px-1 py-1.5 text-[11px] font-semibold leading-none transition ${
                  isAdd
                    ? "bg-primary text-primary-foreground shadow-[0_6px_16px_rgba(58,138,92,0.35)]"
                    : active
                      ? "bg-brand-100 text-brand-900"
                      : "text-[#5F7166] hover:text-primary"
                }`}
              >
                <Icon className="size-[21px]" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
