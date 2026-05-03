export const storage = {
  // Get item
  get: (key) => {
    try {
      const item = localStorage.getItem(`collabhub_${key}`);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error("Error getting from storage:", error);
      return null;
    }
  },

  // Set item
  set: (key, value) => {
    try {
      localStorage.setItem(
        `collabhub_${key}`,
        JSON.stringify(value)
      );
    } catch (error) {
      console.error("Error saving to storage:", error);
    }
  },

  // Remove item
  remove: (key) => {
    try {
      localStorage.removeItem(`collabhub_${key}`);
    } catch (error) {
      console.error("Error removing from storage:", error);
    }
  }
};