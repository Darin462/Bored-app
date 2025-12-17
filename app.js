document.getElementById("btn").addEventListener("click", getActivity);

async function getActivity() {
  const activityEl = document.getElementById("activity");
  activityEl.textContent = "Laster...";

  try {
    const response = await fetch("https://bored-backend.vercel.app/api/randomactivity");
    const data = await response.json();
    activityEl.textContent = data.activity;
  } catch (error) {
    activityEl.textContent = "Klarte ikke hente aktivitet. Prøv igjen.";
    console.error(error);
  }
}
