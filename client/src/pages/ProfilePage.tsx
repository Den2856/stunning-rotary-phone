import { useState, useEffect } from "react";
import axios from "axios";
import ProfileHeaderCard from "../components/ui/profile/ProfileHeaderCard";
import SettingsCard from "../components/ui/profile/SettingsCard";
import ProfileInfoCard from "../components/ui/profile/ProfileInfoCard";
import ConversationsCard from "../components/ui/profile/ConversationsCard";
import ProjectsGallery from "../components/ui/profile/ProjectsGallery";
import Spinner from "../components/ui/Spinner";
import Header from "../components/Header";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [settings, setSettings] = useState<any>(null);
  const [conversations, setConversations] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found");
        return;
      }
      const { data } = await axios.get("/api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProfile(data);
    } catch (error) {
      console.error("Error loading profile", error);
    } finally {
      setLoading(false);
    }
  };

  const loadConversations = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found");
        return;
      }
      const { data } = await axios.get("/api/profile/conversations", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setConversations(data);
    } catch (error) {
      console.error("Error loading conversations", error);
    }
  };

  const loadProjects = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found");
        return;
      }
      const { data } = await axios.get("/api/profile/projects", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProjects(data);
    } catch (error) {
      console.error("Error loading projects", error);
    }
  };

  const loadSettings = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const { data } = await axios.get("/api/profile/settings", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const toBool = (v: any) => v === true || v === 'true' || v === 1 || v === '1';
      setSettings({
        emailOnFollow: toBool(data.emailOnFollow),
        emailOnPostAnswer: toBool(data.emailOnPostAnswer),
        emailOnMention: toBool(data.emailOnMention),
        newLaunches: toBool(data.newLaunches),
        monthlyUpdates: toBool(data.monthlyUpdates),
        subscribeNewsletter: toBool(data.subscribeNewsletter),
      });
    } catch (e) {
      console.error("Error loading settings", e);
    }
  };

  useEffect(() => {
    loadProfile();
    loadSettings();
    loadConversations();
    loadProjects();
  }, []);

  const handleSettingChange = async (key: string, value: boolean) => {
    const prev = settings;
    setSettings((s: any) => (s ? { ...s, [key]: value } : s));
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.patch(
        "/api/profile/settings",
        { [key]: value },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSettings((s: any) => (s ? { ...s, ...data } : s));
    } catch (e) {
      console.error("Error updating settings", e);
      setSettings(prev);
    }
  };



  if (loading) {
    return <Spinner />;
  }

  return (
    <>
      <Header />
      <div className="w-full">
        <div className="mt-4 px-3">
          <ProfileHeaderCard profile={profile} />
          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12">
            <div className="xl:col-span-4">
              <SettingsCard settings={settings} onToggle={handleSettingChange} />
            </div>
            <div className="xl:col-span-5">
              <ProfileInfoCard profile={profile} />
            </div>
            <div className="xl:col-span-3">
              <ConversationsCard items={conversations} />
            </div>
          </div>
          <ProjectsGallery projects={projects} onCreated={loadProjects} />
        </div>
      </div>
    </>
  );
}
