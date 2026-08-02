import { useState, useCallback } from 'react';

const STORAGE_KEY = 'streamvault_mylist';

const loadList = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveList = (list) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // storage full, ignore
  }
};

// Global state shared between hook instances
let _list = loadList();
const _listeners = new Set();

const notify = () => _listeners.forEach((fn) => fn([..._list]));

export const useMyList = () => {
  const [myList, setMyList] = useState(() => loadList());

  // Subscribe to changes
  const update = useCallback((newList) => {
    setMyList(newList);
  }, []);

  if (!_listeners.has(update)) {
    _listeners.add(update);
  }

  const addToList = useCallback((show) => {
    if (!_list.find((s) => s.id === show.id)) {
      _list = [..._list, show];
      saveList(_list);
      notify();
    }
  }, []);

  const removeFromList = useCallback((showId) => {
    _list = _list.filter((s) => s.id !== showId);
    saveList(_list);
    notify();
  }, []);

  const isInList = useCallback(
    (showId) => _list.some((s) => s.id === showId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [myList]
  );

  const toggleList = useCallback(
    (show) => {
      if (isInList(show.id)) {
        removeFromList(show.id);
      } else {
        addToList(show);
      }
    },
    [isInList, addToList, removeFromList]
  );

  return { myList, addToList, removeFromList, isInList, toggleList };
};
