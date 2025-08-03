// DOM Elements
const select = document.querySelector(".select-heading");
const arrow = document.querySelector(".select-heading img");
const options = document.querySelector(".options");
const optionItems = document.querySelectorAll(".option");
const selectText = document.querySelector(".select-heading span");
const aiAssistant = document.querySelector(".virtual-assistant img");
const speakPage = document.querySelector(".speak-page");
const content = document.querySelector(".speak-page h1");
const backBtn = document.querySelector(".back-btn");

// Dropdown Menu Functionality
select.addEventListener("click", () => {
    options.classList.toggle("active-options");
    arrow.classList.toggle("rotate");
});

optionItems.forEach((item) => {
    item.addEventListener("click", () => {
        selectText.innerText = item.innerText;
        options.classList.remove("active-options");
        arrow.classList.remove("rotate");
    });
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!select.contains(e.target)) {
        options.classList.remove("active-options");
        arrow.classList.remove("rotate");
    }
});

// Voice Assistant Functionality
function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

// Voice command processing
const commandHandlers = {
    "open chat": () => {
        speak("Opening chat");
        // chatbox.classList.add("active-chat-box");
    },
    "close chat": () => {
        speak("Closing chat");
        // chatbox.classList.remove("active-chat-box");
    },
    "back": () => navigateTo("back.html"),
    "chest": () => navigateTo("chest.html"),
    "biceps": () => navigateTo("biceps-triceps.html"),
    "triceps": () => navigateTo("biceps-triceps.html"),
    "shoulder": () => navigateTo("shoulder.html"),
    "leg": () => navigateTo("leg.html"),
    "All": () => navigateTo("workout.html"),
    "home": () => navigateTo("index.html"),
    "hello": () => speak("Hello! How can I help you with your workout today?"),
    "hey": () => speak("Hey there! Ready for some exercise?"),
    "who are you": () => speak("I'm Jarvis your Smart Fit virtual assistant, created to help with your workouts!"),
    "time": () => speak(`The current time is ${new Date().toLocaleTimeString()}`),
    "date": () => speak(`Today's date is ${new Date().toLocaleDateString()}`),
    "default": (message) => {
        const searchQuery = message.replace(/(shipra|shifra)/i, "").trim();
        speak(`Searching for information about ${searchQuery}`);
        window.open(`https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`, "_blank");
    }
};

// Navigation helper
function navigateTo(page) {
    speak(`Opening ${page.replace('.html', '')} page`);
    window.open(page, "_self");
}

// Process voice commands
function takeCommand(message) {
    let handled = false;
    
    for (const [keyword, handler] of Object.entries(commandHandlers)) {
        if (message.includes(keyword)) {
            handler();
            handled = true;
            break;
        }
    }
    
    if (!handled) {
        // Check for website openings
        const websitePatterns = {
            "youtube": "https://youtube.com/",
            "google": "https://google.com/",
            "facebook": "https://facebook.com/",
            "instagram": "https://instagram.com/"
        };
        
        for (const [site, url] of Object.entries(websitePatterns)) {
            if (message.includes(site)) {
                speak(`Opening ${site}`);
                window.open(url, "_blank");
                handled = true;
                break;
            }
        }
        
        // Check for app openings
        const appPatterns = {
            "calculator": "calculator://",
            "whatsapp": "whatsapp://"
        };
        
        for (const [app, scheme] of Object.entries(appPatterns)) {
            if (message.includes(app)) {
                speak(`Opening ${app}`);
                window.open(scheme);
                handled = true;
                break;
            }
        }
        
        if (!handled) {
            commandHandlers.default(message);
        }
    }
}

// Voice recognition events
recognition.onresult = (event) => {
    speakPage.style.display = "none";
    const transcript = event.results[0][0].transcript.toLowerCase();
    content.innerText = transcript;
    takeCommand(transcript);
};

recognition.onerror = (event) => {
    speakPage.style.display = "none";
    speak("Sorry, I didn't catch that. Please try again.");
    console.error('Speech recognition error', event.error);
};

recognition.onend = () => {
    // Auto-restart listening if needed
};

// UI Event Listeners
aiAssistant.addEventListener("click", () => {
    recognition.start();
    speakPage.style.display = "flex";
    speak("Hey I'm Jarvis, What can I Help You");
});

backBtn?.addEventListener("click", () => {
    speakPage.style.display = "none";
    speak("Closing voice assistant");
});

// Exercise voice instruction buttons
document.querySelectorAll('.voice-instruction-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const exercise = btn.dataset.exercise;
        speak(`Instructions for ${exercise}: `);
        giveExerciseInstructions(exercise);
    });
});

// Exercise instructions database
function giveExerciseInstructions(exercise) {
    const instructions = {
      "cable extension":
        "Stand facing away from the cable machine with rope attachment. Grab the rope with both hands behind your head. Extend your elbows to push the rope forward, then slowly return to starting position.",
      "barbell row":
        "Stand with feet shoulder-width apart, bend at hips with slightly bent knees. Grip barbell with hands slightly wider than shoulders. Pull barbell to your lower chest, keeping elbows close to body, then lower slowly.",
      "lat pulldown":
        "Sit at the lat pulldown machine with thighs under pads. Grip the bar wider than shoulder width. Pull the bar down to your upper chest, squeezing shoulder blades together, then slowly return to starting position.",
      "pull ups":
        "Grip the pull-up bar with hands slightly wider than shoulders, palms facing away. Hang with arms fully extended. Pull yourself up until your chin clears the bar, then lower slowly with control.",
      "machine pulldown":
        "Sit at the machine with knees under pads. Grip the handles with palms facing each other. Pull handles down to chest level while keeping torso stable, then slowly return to starting position.",
      "incline dumbbell fly":
        "Lie on an incline bench (30-45 degrees) with dumbbells held above your chest, palms facing each other. Lower the weights out to the sides in a wide arc, keeping a slight bend in elbows. Bring them back up in a controlled motion, squeezing your chest at the top.",
      "incline barbell press":
        "Lie on an incline bench (30-45 degrees), grip the barbell slightly wider than shoulder-width. Lower it to your upper chest, then press upward until arms are fully extended. Keep your back and glutes firmly on the bench.",
      "diamond push ups":
        "Start in a high plank position with hands close together, thumbs and index fingers forming a diamond shape. Lower your chest toward your hands, keeping elbows close to your body, then push back up.",
      butterfly:
        "Sit on the pec-deck machine with back flat against the pad. Grip the handles with elbows slightly bent. Bring your arms together in front of you, squeezing your chest, then slowly return to the starting position with control.",
      "incline machine press":
        "Adjust the seat of the incline press machine to a 30-45 degree angle. Grip the handles at chest level, push upward until arms are extended (without locking elbows), then lower slowly.",
      "barbell curl":
        "Stand holding a barbell with an underhand grip, arms extended. Curl the bar up while keeping elbows close, then lower slowly.",
      "machine curl":
        "Sit at the curl machine, grip the handles with palms up. Curl the weight up by bending elbows, then control the descent.",
      "hammer curl":
        "Hold dumbbells with palms facing inward (neutral grip). Curl the weights up without rotating wrists, then lower slowly.",
      "dips": "Grip parallel bars, lower your body by bending elbows to 90 degrees. Push back up using triceps and chest strength.",
      "barbell triceps extension":
        "Hold a barbell overhead with hands close together. Lower it behind your head by bending elbows, then extend back up.",
      "shoulder dumbbell press":
        "Sit on a bench with dumbbells at shoulder height, palms forward. Press upwards until arms lock, then lower slowly.",
      "barbell stretch":
        "Stand holding a barbell behind your back with hands shoulder-width. Gently lift the bar upward to stretch shoulders and chest.",
      "machine side raise":
        "Sit at the lateral raise machine, grip handles with elbows slightly bent. Lift arms to shoulder height, then lower with control.",
      "rear delt fly":
        "Bend forward holding dumbbells, palms facing each other. Raise arms out to sides, squeezing rear delts, then lower slowly.",
      "plate front raise":
        "Stand holding a weight plate with both hands at thigh level. Raise it to eye level, keeping arms straight, then lower slowly.",
    };
    
    if (instructions[exercise.toLowerCase()]) {
        speak(instructions[exercise.toLowerCase()]);
    } else {
        speak(`I don't have specific instructions for ${exercise}. Would you like me to search for it?`);
    }
}