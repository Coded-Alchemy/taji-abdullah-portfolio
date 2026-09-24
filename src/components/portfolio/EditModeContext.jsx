import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { base44 } from '@/api/base44Client';

const EditModeContext = createContext(null);

export function EditModeProvider({ children }) {
  const [isOwner, setIsOwner] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.auth.isAuthenticated().then(setIsOwner).catch(() => setIsOwner(false));
  }, []);

  const refreshProfile = useCallback(async () => {
    try {
      const list = await base44.entities.Profile.list('-updated_date', 1);
      setProfile(list[0] || null);
    } catch {
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const updateProfile = useCallback(
    async (data) => {
      if (!profile) return null;
      const updated = await base44.entities.Profile.update(profile.id, data);
      setProfile(updated);
      return updated;
    },
    [profile]
  );

  return (
    <EditModeContext.Provider
      value={{ isOwner, editMode, setEditMode, profile, loading, refreshProfile, updateProfile }}
    >
      {children}
    </EditModeContext.Provider>
  );
}

export function useEditMode() {
  const ctx = useContext(EditModeContext);
  if (!ctx) throw new Error('useEditMode must be used within EditModeProvider');
  return ctx;
}