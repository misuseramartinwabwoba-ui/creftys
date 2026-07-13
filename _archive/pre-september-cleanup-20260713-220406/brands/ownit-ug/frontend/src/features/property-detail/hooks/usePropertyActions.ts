import { useState, useCallback } from 'react';
import { useAuth } from '../../../hooks/useAuth';

export const usePropertyActions = (propertyId: string | undefined, isSavedInitially: boolean) => {
  const { user, saveProperty, unsaveProperty } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(isSavedInitially);
  const [copied, setCopied] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [showUndoToast, setShowUndoToast] = useState(false);

  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  const handleSaveToggle = useCallback(async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      if (isSaved) {
        await unsaveProperty(propertyId!);
        setIsSaved(false);
      } else {
        await saveProperty(propertyId!);
        setIsSaved(true);
      }
    } finally {
      setIsSaving(false);
    }
  }, [user, isSaved, propertyId, saveProperty, unsaveProperty]);

  const handleHideToggle = useCallback(() => {
    if (!user) return;
    const newState = !isHidden;
    setIsHidden(newState);
    localStorage.setItem(`ownit-hide-${propertyId}`, String(newState));
    if (newState) setShowUndoToast(true);
  }, [user, isHidden, propertyId]);

  const undoHide = useCallback(() => {
    setIsHidden(false);
    localStorage.removeItem(`ownit-hide-${propertyId}`);
    setShowUndoToast(false);
  }, [propertyId]);

  return {
    isSaving,
    isSaved,
    copied,
    isHidden,
    showUndoToast,
    copyLink,
    handleSaveToggle,
    handleHideToggle,
    undoHide,
    setShowUndoToast,
  };
};
