import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import PageHeader from "../../components/ui/PageHeader";
import ProfileCard from "../../components/settings/ProfileCard";
import ThemeCard from "../../components/settings/ThemeCard";
import EmailPreferenceCard from "../../components/settings/EmailPreferenceCard";
import PasswordCard from "../../components/settings/PasswordCard";
import DangerZoneCard from "../../components/settings/DangerZoneCard";
import LogoutCard from "../../components/settings/LogoutCard";

import {
  getCurrentUser,
  updateProfile,
  getSettings,
  updateSettings,
  changePassword,
} from "../../api/userApi";
import { useAuth } from "../../context/AuthContext";

function Settings() {
  const navigate = useNavigate();
  const { setUser: setGlobalUser, logout } = useAuth();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [frequency, setFrequency] = useState("NONE");

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true);
      const [userRes, settingsRes] = await Promise.all([
        getCurrentUser(),
        getSettings(),
      ]);
      const fetchedUser = userRes.data?.data ?? null;
      setUser(fetchedUser);
      setGlobalUser(fetchedUser);
      setFrequency(settingsRes.data?.data?.emailFrequency || "NONE");
    } catch (error) {
      console.error(error);
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  }, [setGlobalUser]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const handleProfileSave = async (data) => {
    try {
      const response = await updateProfile(data);
      const updated = response.data?.data;
      setUser(updated);
      setGlobalUser(updated);
      toast.success(response.data?.message || "Profile updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Profile update failed");
    }
  };

  const handlePasswordChange = async (data) => {
    try {
      const response = await changePassword(data);
      toast.success(response.data?.message || "Password updated");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Password update failed");
      return false;
    }
  };

  const handleSettingsSave = async () => {
    try {
      const response = await updateSettings({ emailFrequency: frequency });
      toast.success(response.data?.message || "Preferences saved");
    } catch (error) {
      toast.error(error.response?.data?.message || "Settings update failed");
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Signed out");
    navigate("/login", { replace: true });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Settings"
        subtitle="Manage your profile, appearance, email reports, and account security."
      />

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <ProfileCard user={user} onSave={handleProfileSave} />
          <ThemeCard />
          <EmailPreferenceCard
            frequency={frequency}
            setFrequency={setFrequency}
            onSave={handleSettingsSave}
          />
          <PasswordCard onSave={handlePasswordChange} />
          <DangerZoneCard />
          <LogoutCard onLogout={handleLogout} />
        </div>
      )}
    </div>
  );
}

export default Settings;
