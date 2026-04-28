const API_BASE_URL = import.meta.env.VITE_API_URL;

export async function sendMessage(message) {
  const res = await fetch(`${API_BASE_URL}/api/message`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  return res.json();
}