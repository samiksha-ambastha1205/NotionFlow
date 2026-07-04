import { FormEvent, useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import * as profileApi from "../api/profile";
import { extractErrorMessage } from "../api/client";

const COLOR_OPTIONS = ["#4F7A5B", "#BE5138", "#D8A93B", "#6B7BA6", "#8C6E54", "#5E8C61"];

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [avatarColor, setAvatarColor] = useState(user?.avatarColor ?? "#4F7A5B");
  const [profileMessage, setProfileMessage] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  async function handleProfileSubmit(e: FormEvent) {
    e.preventDefault();
    setProfileError(null);
    setProfileMessage(null);
    setIsSavingProfile(true);
    try {
      const updated = await profileApi.updateProfile({ name, avatarColor });
      updateUser(updated);
      setProfileMessage("Profile updated");
    } catch (err) {
      setProfileError(extractErrorMessage(err));
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(e: FormEvent) {
    e.preventDefault();
    setPasswordError(null);
    setPasswordMessage(null);
    setIsSavingPassword(true);
    try {
      await profileApi.changePassword({ currentPassword, newPassword });
      setPasswordMessage("Password changed successfully");
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      setPasswordError(extractErrorMessage(err));
    } finally {
      setIsSavingPassword(false);
    }
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="min-h-screen flex-1">
        <Navbar title="Profile" />
        <main className="mx-auto max-w-xl px-8 py-8 space-y-6">
          <form onSubmit={handleProfileSubmit} className="card p-6">
            <h2 className="font-display text-base font-semibold text-ink-light dark:text-ink-dark">Your details</h2>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-muted-light dark:text-muted-dark">Name</label>
              <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-muted-light dark:text-muted-dark">Email</label>
              <input className="input-field opacity-60" value={user?.email} disabled />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-muted-light dark:text-muted-dark">Avatar color</label>
              <div className="flex gap-2">
                {COLOR_OPTIONS.map((c) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => setAvatarColor(c)}
                    className={`h-8 w-8 rounded-full border-2 ${avatarColor === c ? "border-ink-light dark:border-ink-dark" : "border-transparent"}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
            {profileError && <p className="mt-3 text-sm text-danger">{profileError}</p>}
            {profileMessage && <p className="mt-3 text-sm text-success">{profileMessage}</p>}
            <button type="submit" disabled={isSavingProfile} className="btn-primary mt-5">
              {isSavingProfile ? "Saving…" : "Save changes"}
            </button>
          </form>

          <form onSubmit={handlePasswordSubmit} className="card p-6">
            <h2 className="font-display text-base font-semibold text-ink-light dark:text-ink-dark">Change password</h2>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-muted-light dark:text-muted-dark">Current password</label>
              <input
                type="password"
                required
                className="input-field"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-muted-light dark:text-muted-dark">New password</label>
              <input
                type="password"
                required
                className="input-field"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            {passwordError && <p className="mt-3 text-sm text-danger">{passwordError}</p>}
            {passwordMessage && <p className="mt-3 text-sm text-success">{passwordMessage}</p>}
            <button type="submit" disabled={isSavingPassword} className="btn-primary mt-5">
              {isSavingPassword ? "Updating…" : "Update password"}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
