const express = require('express');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv');
const fetch = require('node-fetch');

dotenv.config();

//Middleware to parse JSON
app.use(express.json());

app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type','Authorization'],
}));

// Test routes
app.get ('/', (req,res) => {
    res.send('Server is working!');
});

// Weather route
app.get('/weather', async (req, res) => {

    // 1. Get city from query
    const city = req.query.city
    console.log('City requested:', city)

    // 2. Fetch from OpenWeatherMap
    const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
    )

    // 3. Parse JSON
    const data = await response.json()
    console.log('Data received:',data)

    // 4.Send data to frontend 
    res.json(data)

    
})



app.listen(3001,()=> {
    console.log('server running in port 3001');
});

