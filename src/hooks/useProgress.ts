import { useState, useEffect } from 'react';

export interface PageProgress {
    isRead: boolean;
    markedForRevision: boolean;
    difficultyRating: number; // 0 = unrated, 1-3 stars
}

export interface ProgressState {
    [slug: string]: PageProgress;
}

export function useProgress(slug: string) {
    // Global state in localStorage
    const STORAGE_KEY = 'gate_prep_progress';
    const [progress, setProgress] = useState<ProgressState>({});

    // Load initial state
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                setProgress(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse progress", e);
            }
        }
    }, []);

    // Helper to update specific field for current slug
    const updateProgress = (updates: Partial<PageProgress>) => {
        setProgress(prev => {
            const current = prev[slug] || { isRead: false, markedForRevision: false, difficultyRating: 0 };
            const newState = {
                ...prev,
                [slug]: { ...current, ...updates }
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
            return newState;
        });
    };

    const markAsRead = (isRead: boolean) => updateProgress({ isRead });
    const toggleRevision = () => {
        const current = progress[slug] || { isRead: false, markedForRevision: false, difficultyRating: 0 };
        updateProgress({ markedForRevision: !current.markedForRevision });
    };
    const setRating = (rating: number) => updateProgress({ difficultyRating: rating });

    // Global Import/Export
    const exportProgress = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(progress));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "gate_prep_progress.json");
        document.body.appendChild(downloadAnchorNode); // required for firefox
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    };

    const importProgress = (file: File) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const json = JSON.parse(event.target?.result as string);
                // Validate minimally
                if (typeof json === 'object') {
                    setProgress(json);
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(json));
                    alert("Progress restored successfully!");
                }
            } catch (e) {
                alert("Invalid progress file.");
            }
        };
        reader.readAsText(file);
    };

    const currentData = progress[slug] || { isRead: false, markedForRevision: false, difficultyRating: 0 };

    return {
        isRead: currentData.isRead,
        markedForRevision: currentData.markedForRevision,
        difficultyRating: currentData.difficultyRating,
        markAsRead,
        toggleRevision,
        setRating,
        exportProgress,
        importProgress
    };
}
