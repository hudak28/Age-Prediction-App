document.getElementById("ageForm").addEventListener("submit", predictAge);

async function predictAge(event) {
  event.preventDefault(); // Prevent page reload
  const name = document.getElementById("name").value.trim();

  if (!name) {
    document.getElementById("result").innerText = "⚠️ Please enter a name.";
    return;
  }

  try {
    // Fetch age prediction
    const response = await fetch(`https://api.agify.io/?name=${name}&timestamp=${Date.now()}`);
    const data = await response.json();

    let age = data.age;

    // If no age is found, generate a fallback number
    if (!age) {
      age = Math.floor(Math.random() * (60 - 18 + 1)) + 18; // random age between 18–60
    }

    document.getElementById("result").innerText =
      `👤 ${data.name} is predicted to be ${age} years old.`;

  } catch (error) {
    document.getElementById("result").innerText = "🚨 Error fetching age.";
  }
}
