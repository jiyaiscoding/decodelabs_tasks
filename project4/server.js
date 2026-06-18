const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

// In-Memory Database containing 50 Indian Cities
const weatherDB = {
    // SUNNY CITIES (13)
    "jaipur": { temp: 38, condition: "Sunny", humidity: "20%", advice: "The desert sun is intense. Grab an block of sunscreen!" },
    "chennai": { temp: 34, condition: "Sunny", humidity: "75%", advice: "Hot and tropical. Keep coconut water handy!" },
    "delhi": { temp: 41, condition: "Sunny", humidity: "15%", advice: "Peak summer heatwave conditions. Stay indoors." },
    "jodhpur": { temp: 39, condition: "Sunny", humidity: "18%", advice: "Clear blue skies over the Sun City." },
    "nagpur": { temp: 42, condition: "Sunny", humidity: "12%", advice: "Extremely hot afternoon. Stay well hydrated." },
    "ahmedabad": { temp: 40, condition: "Sunny", humidity: "22%", advice: "Dry summer heat. Wear loose cotton clothing." },
    "hyderabad": { temp: 35, condition: "Sunny", humidity: "40%", advice: "Bright and warm. Perfect evening for biryani." },
    "lucknow": { temp: 38, condition: "Sunny", humidity: "30%", advice: "Sunny skies over the City of Nawabs." },
    "agra": { temp: 39, condition: "Sunny", humidity: "25%", advice: "Clear visibility. Great day to see the Taj Mahal." },
    "varanasi": { temp: 37, condition: "Sunny", humidity: "45%", advice: "Warm ghat breeze. Carry a water bottle." },
    "pune": { temp: 32, condition: "Sunny", humidity: "50%", advice: "Pleasant afternoon sun with a cool breeze." },
    "visakhapatnam": { temp: 33, condition: "Sunny", humidity: "80%", advice: "Humid coastal weather. Take a stroll at RK beach." },
    "madurai": { temp: 36, condition: "Sunny", humidity: "55%", advice: "Strong southern sunshine. Protect yourself from UV." },

    // CLOUDY CITIES (12)
    "bengaluru": { temp: 24, condition: "Cloudy", humidity: "65%", advice: "Perfect garden city weather. Ideal for a cafe visit!" },
    "munnar": { temp: 18, condition: "Cloudy", humidity: "85%", advice: "Misty clouds rolling over tea plantations." },
    "ooty": { temp: 16, condition: "Cloudy", humidity: "80%", advice: "Chilly and overcast. Grab a hot cup of local tea." },
    "shillong": { temp: 20, condition: "Cloudy", humidity: "78%", advice: "Beautiful low-hanging clouds in the Scotland of the East." },
    "mysuru": { temp: 27, condition: "Cloudy", humidity: "60%", advice: "Comfortable overcast skies over the palace city." },
    "coimbatore": { temp: 29, condition: "Cloudy", humidity: "65%", advice: "Cool breeze coming through the Palghat gap." },
    "dehradun": { temp: 22, condition: "Cloudy", humidity: "70%", advice: "Pleasant mountain foothills weather." },
    "imphal": { temp: 23, condition: "Cloudy", humidity: "75%", advice: "Cool valley breeze with grey clouds overhead." },
    "ranchi": { temp: 26, condition: "Cloudy", humidity: "68%", advice: "Nice overcast weather on the Chota Nagpur plateau." },
    "chandigarh": { temp: 28, condition: "Cloudy", humidity: "55%", advice: "Pleasant grey skies over Sukhna Lake." },
    "bhopal": { temp: 30, condition: "Cloudy", humidity: "60%", advice: "Cooler winds coming off the Upper Lake." },
    "indore": { temp: 31, condition: "Cloudy", humidity: "50%", advice: "Nice evening weather expected. Go try street food!" },

    // RAINY CITIES (13)
    "mumbai": { temp: 28, condition: "Rainy", humidity: "95%", advice: "Heavy monsoon tracking. Grab an umbrella and Vada Pav!" },
    "cherrapunji": { temp: 19, condition: "Rainy", humidity: "99%", advice: "Non-stop heavy rainfall. Experience the wettest place!" },
    "kochi": { temp: 27, condition: "Rainy", humidity: "90%", advice: "Tropical monsoon downpour hitting the coast." },
    "kolkata": { temp: 29, condition: "Rainy", humidity: "88%", advice: "Active thunder showers. Watch out for waterlogging." },
    "goa": { temp: 26, condition: "Rainy", humidity: "92%", advice: "Monsoon in Goa! Beautiful green landscapes." },
    "thiruvananthapuram": { temp: 27, condition: "Rainy", humidity: "90%", advice: "Early morning downpours sweeping the coast." },
    "guwahati": { temp: 25, condition: "Rainy", humidity: "94%", advice: "Heavy rain near the Brahmaputra valley." },
    "darjeeling": { temp: 14, condition: "Rainy", humidity: "96%", advice: "Chilly rain drops and thick fog over hills." },
    "mangaluru": { temp: 26, condition: "Rainy", humidity: "93%", advice: "Heavy coastal downpour with active wind waves." },
    "bhubaneswar": { temp: 28, condition: "Rainy", humidity: "89%", advice: "Monsoon clouds bringing steady precipitation." },
    "patna": { temp: 29, condition: "Rainy", humidity: "85%", advice: "Humid afternoon broken up by sharp showers." },
    "raipur": { temp: 30, condition: "Rainy", humidity: "82%", advice: "Monsoon front active across central plains." },
    "surat": { temp: 28, condition: "Rainy", humidity: "91%", advice: "Steady rain showers wetting the city." },

    // SNOWY CITIES (12)
    "leh": { temp: -12, condition: "Snowy", humidity: "80%", advice: "Sub-zero Himalayan winter. Heavy woolens required." },
    "manali": { temp: -2, condition: "Snowy", humidity: "85%", advice: "Fresh snow layer on Mall Road! Great for skiing." },
    "gulmarg": { temp: -5, condition: "Snowy", humidity: "90%", advice: "Perfect powder snow! Ski slopes are open." },
    "srinagar": { temp: 1, condition: "Snowy", humidity: "88%", advice: "Light snow falling beautifully over Dal Lake." },
    "shimla": { temp: -1, condition: "Snowy", humidity: "82%", advice: "The ridge is covered in a beautiful white blanket." },
    "ladakh": { temp: -15, condition: "Snowy", humidity: "75%", advice: "Extreme cold alert. Frozen lake conditions." },
    "gangtok": { temp: 3, condition: "Snowy", humidity: "85%", advice: "Snowfall near Tsomgo Lake. Wrap up warmly." },
    "kedarnath": { temp: -8, condition: "Snowy", humidity: "90%", advice: "Heavy mountain snow accumulations." },
    "badrinath": { temp: -7, condition: "Snowy", humidity: "88%", advice: "Valleys completely blanketed in deep winter snow." },
    "tawang": { temp: -3, condition: "Snowy", humidity: "84%", advice: "Heavy snowfall in the high passes." },
    "auli": { temp: -4, condition: "Snowy", humidity: "89%", advice: "Spectacular snow slopes looking out to Nanda Devi." },
    "dharamshala": { temp: 4, condition: "Snowy", humidity: "75%", advice: "Chilly winds with snowfall on upper Dhauladhar ranges." }
};

app.post('/api/weather', (req, res) => {
    const { city } = req.body;

    if (!city || city.trim() === "") {
        return res.status(400).json({ error: "Please type a city name first." });
    }

    const searchCity = city.trim().toLowerCase();

    if (weatherDB[searchCity]) {
        res.status(200).json({
            cityName: city.trim(),
            ...weatherDB[searchCity]
        });
    } else {
        res.status(404).json({ error: `City "${city}" is not in our Indian weather simulator directory.` });
    }
});

app.listen(5000, () => console.log('Weather Backend running on port 5000 with 50 Indian Cities!'));