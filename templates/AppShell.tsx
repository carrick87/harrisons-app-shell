import { Link, useLocation } from "react-router-dom";
import { useCallback, useMemo, useState } from "react";

import ReleaseFooter from "@/components/ReleaseFooter";
import { useAuth } from "@/lib/auth/AuthContext";

const baseNav = [
  {
    href: "/",
    code: "AR",
    label: "Receivables",
  },
  {
    href: "/admin",
    code: "OPS",
    label: "Data ops",
    adminOnly: true,
  },
  {
    href: "/users",
    code: "USR",
    label: "Users",
    superOnly: true,
  },
];

export default function AppShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { pathname } = useLocation();
  const { leaveUser, profile, isAdmin, role, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const isSuper = role === "super_admin";

  const nav = useMemo(
    () =>
      baseNav.filter((item) => {
        if ("superOnly" in item && item.superOnly) return isSuper;
        if ("adminOnly" in item && item.adminOnly) return isAdmin;
        return true;
      }),
    [isAdmin, isSuper],
  );

  const onSignOut = useCallback(async () => {
    setSigningOut(true);
    try {
      await signOut();
    } finally {
      setSigningOut(false);
    }
  }, [signOut]);

  const displayName = leaveUser?.name || profile?.name || "Signed in";
  const employeeNumber =
    leaveUser?.employeeNumber || profile?.employeeNumber || "";
  const roleLabel = (profile?.role ?? "").replaceAll("_", " ");

  return (
    <div className="book">
      <aside className="thumbs" aria-label="Primary navigation">
        <div className="thumb-row">
          <div className="mb-2 flex items-center gap-2 px-1">
            <img
              className="brand-mark"
              src="/harrisons-mark.png"
              alt="Harrisons"
              width={36}
              height={36}
            />
            <div className="min-w-0">
              <p className="m-0 text-sm font-semibold text-[var(--color-primary)]">
                CreditCheck
              </p>
              <p className="m-0 text-[0.68rem] uppercase tracking-wide text-[var(--color-muted-foreground)]">
                Harrisons Sabah
              </p>
            </div>
          </div>
          {nav.map(({ href, code, label }) => {
            const active =
              href === "/"
                ? pathname === "/" || pathname === ""
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                to={href}
                className="thumb"
                aria-current={active ? "page" : undefined}
              >
                <strong>{code}</strong>
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
        <div className="colophon">
          <p className="truncate font-medium text-[var(--color-foreground)]">
            {displayName}
          </p>
          <p className="truncate">
            {employeeNumber}
            {roleLabel ? (
              <>
                {" · "}
                <span className="role">{roleLabel}</span>
              </>
            ) : null}
          </p>
          <button
            type="button"
            onClick={() => void onSignOut()}
            disabled={signingOut}
          >
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </aside>

      <div className="sheet">
        {children}
        <ReleaseFooter />
      </div>
    </div>
  );
}
