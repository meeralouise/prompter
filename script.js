const types = ["essay", "poem", "fictional story", "script", "paragraph"];
const characterCounts = Array.from({ length: 11 }, (_, i) => i);
const times = ["50 BCE", "1450 CE", "1920", "2008", "2025", "3025", "a distant future"];
const slots = ["type", "characters", "location", "time"];

document.getElementById("spin").addEventListener("click", spinSlots);

async function spinSlots() {

playRandomAudio();
      
  document.getElementById("prompt").textContent = "";

  // Load city data before spinning
  const cityData = await loadCities();

  slots.forEach((slotId, index) => {
    const el = document.getElementById(slotId);
    let options;

    if (slotId === "type") options = types;
    if (slotId === "characters") options = characterCounts;
    if (slotId === "time") options = times;
    if (slotId === "location") {
    
      options = cityData.flatMap((c) => {
        if (Array.isArray(c.cities) && c.cities.length > 0) {
          return c.cities.map((city) => `${city}, ${c.name}`);
        } else {
          return [c.name]; 
        }
      });
    }

    let count = 0;
    const interval = setInterval(() => {
      el.textContent = options[Math.floor(Math.random() * options.length)];
      count++;
      if (count > 20 + index * 5) {
        clearInterval(interval);
        el.dataset.final = el.textContent;

       
        if (slotId === "time") showPrompt();
      }
    }, 100);
  });
}

function playRandomAudio(){
    const audios = ["seanready.mp3", "tarkaready.mp3", "nathanready.mp3", "lilyready.mp3"];
    const randomAudio = audios[Math.floor(Math.random() * audios.length )];
    const audio = new Audio (randomAudio);
    audio.play();

}

function showPrompt() {
  const type = document.getElementById("type").dataset.final;
  const characters = document.getElementById("characters").dataset.final;
  const location = document.getElementById("location").dataset.final;
  const time = document.getElementById("time").dataset.final;

  const prompt = `Write a ${type} with ${characters} character(s), set in ${location}, that takes place in ${time}.`;

  const promptBox = document.getElementById("prompt");
  promptBox.textContent = prompt;
  promptBox.style.display = "block";
}


async function loadCities() {
  try {
    const res = await fetch("cities.json");
    if (!res.ok) throw new Error("Could not load cities.json");
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error loading cities:", err);
    return [
      { name: "a secret island", cities: [""] },
      { name: "a distant galaxy", cities: [""] },
      { name: "ancient Egypt", cities: [""] },
      { name: "a forgotten kingdom", cities: [""] },
      { name: "a city at the bottom of the sea", cities: [""] },
      { name: "a virtual world made of dreams", cities: [""] },
    ];
  }
}
