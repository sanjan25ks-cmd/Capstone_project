
const API_URL = "https://capstone-project-1-k4ze.onrender.com";

export const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    const text = await response.text();

    let data;

    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      throw new Error(
        `Server returned invalid response. Status: ${response.status}`
      );
    }

    if (!response.ok) {
      throw new Error(data.message || `API Error: ${response.status}`);
    }

    return data;

  } catch (error) {
    console.error("API Request Error:", error);
    throw error;
  }
};

// 1. Register
export const registerUser = (userData) => {
  return apiRequest("/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

// 2. Login
export const loginUser = (userData) => {
  return apiRequest("/login", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

// 3. Add Study Session
export const addSession = (sessionData) => {
  return apiRequest("/sessions", {
    method: "POST",
    body: JSON.stringify(sessionData),
  });
};

// 4. Get All Sessions
export const getAllSessions = () => {
  return apiRequest("/sessions");
};

// 5. Edit Study Session
export const updateSession = (id, sessionData) => {
  return apiRequest(`/sessions/${id}`, {
    method: "PUT",
    body: JSON.stringify(sessionData),
  });
};

// 6. Delete Study Session
export const deleteSession = (id) => {
  return apiRequest(`/sessions/${id}`, {
    method: "DELETE",
  });
};

// 7. Update Session Status
export const updateSessionStatus = (id, status) => {
  return apiRequest(`/sessions/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
};

// 8. Get Progress
export const getProgress = () => {
  return apiRequest("/progress");
};

// 9. Get Reminders
export const getReminders = () => {
  return apiRequest("/reminders");
};
