import { useCallback, useEffect, useMemo, useState } from "react";

import { PageLoading } from "@/components/PageLoading";
import { useAuth } from "@/lib/auth/AuthContext";
import {
  isAppRole,
  type AppRole,
  type AppUserProfile,
} from "@/lib/auth/types";

function isRecord(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

const ROLE_OPTIONS: { value: AppRole; label: string }[] = [
  { value: "super_admin", label: "Super admin" },
  { value: "admin", label: "Admin" },
  { value: "user", label: "User" },
];

export default function UsersPage() {
  const { getAccessToken, profile: actor } = useAuth();
  const [users, setUsers] = useState<AppUserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await getAccessToken();
      const res = await fetch("/api/users", {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      const json: unknown = await res.json();
      if (!res.ok || !isRecord(json)) {
        throw new Error(
          isRecord(json) && typeof json.error === "string"
            ? json.error
            : "Unable to load users",
        );
      }
      const rows = Array.isArray(json.users) ? json.users : [];
      const parsed: AppUserProfile[] = [];
      for (const row of rows) {
        if (!isRecord(row)) continue;
        if (
          typeof row.id !== "string" ||
          typeof row.firebaseUid !== "string" ||
          typeof row.employeeNumber !== "string" ||
          typeof row.name !== "string" ||
          typeof row.email !== "string" ||
          !isAppRole(row.role)
        ) {
          continue;
        }
        parsed.push({
          id: row.id,
          firebaseUid: row.firebaseUid,
          employeeNumber: row.employeeNumber,
          name: row.name,
          email: row.email,
          role: row.role,
          isActive: row.isActive !== false,
        });
      }
      setUsers(parsed);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load users");
    } finally {
      setLoading(false);
    }
  }, [getAccessToken]);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      [u.employeeNumber, u.name, u.email, u.role]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [users, query]);

  async function saveUser(
    user: AppUserProfile,
    patch: { role?: AppRole; isActive?: boolean },
  ) {
    setSavingId(user.id);
    setMessage(null);
    setError(null);
    try {
      const token = await getAccessToken();
      const res = await fetch(`/api/users/${user.id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(patch),
      });
      const json: unknown = await res.json();
      if (!res.ok || !isRecord(json)) {
        throw new Error(
          isRecord(json) && typeof json.error === "string"
            ? json.error
            : "Update failed",
        );
      }
      setMessage(
        typeof json.message === "string" ? json.message : "User updated.",
      );
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Update failed");
    } finally {
      setSavingId(null);
    }
  }

  return (
    <section className="sheet-panel">
      <h1>Manage users</h1>
      <p className="note">
        People who signed in with Leave App. Only a super admin can change roles
        or deactivate accounts. New sign-ins start as <code>user</code> after the
        first super admin is created.
      </p>

      <div className="users-toolbar">
        <input
          type="search"
          placeholder="Search employee no, name, email, role"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search users"
        />
        <button type="button" className="hrs-btn" onClick={() => void load()}>
          Refresh
        </button>
      </div>

      {error ? (
        <p className="banner" role="alert">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="note" role="status">
          {message}
        </p>
      ) : null}

      {loading ? <PageLoading label="Loading users…" /> : null}
      {!loading ? (
        <div className="users-table-wrap">
          <table className="users-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5}>No users match this search.</td>
                </tr>
              ) : (
                filtered.map((user) => {
                  const busy = savingId === user.id;
                  const self = actor?.id === user.id;
                  return (
                    <tr key={user.id}>
                      <td className="font-mono text-xs">{user.employeeNumber}</td>
                      <td>{user.name || "—"}</td>
                      <td>{user.email || "—"}</td>
                      <td>
                        <select
                          className="hrs-select"
                          aria-label={`Role for ${user.name || user.employeeNumber}`}
                          value={user.role}
                          disabled={busy || self}
                          onChange={(e) => {
                            const role = e.target.value as AppRole;
                            if (!isAppRole(role) || role === user.role) return;
                            void saveUser(user, { role });
                          }}
                        >
                          {ROLE_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                              {self && opt.value === user.role
                                ? " (you)"
                                : ""}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <label className="inline-flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={user.isActive}
                            disabled={busy || self}
                            onChange={(e) => {
                              void saveUser(user, {
                                isActive: e.target.checked,
                              });
                            }}
                          />
                          <span
                            className={`status-pill ${user.isActive ? "active" : "inactive"}`}
                          >
                            {user.isActive ? "Active" : "Inactive"}
                          </span>
                        </label>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
