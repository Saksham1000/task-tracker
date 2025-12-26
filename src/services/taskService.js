const STORAGE_KEY = "tasks_data";

/**
 * Simulate a small delay and return tasks from localStorage.
 */
export const taskService = {
  async getTasks() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const raw = localStorage.getItem(STORAGE_KEY);
        resolve(raw ? JSON.parse(raw) : []);
      }, 200);
    });
  },

  async saveTasks(tasks) {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        resolve();
      }, 200);
    });
  }
};
