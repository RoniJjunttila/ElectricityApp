import mongoose from 'mongoose';
import DataPrices from '../../models/mongoSchema'; 
import { NextResponse } from 'next/server';
const mongoURL = `mongodb+srv://${process.env.MONGO_USERNAME}:${process.env.MONGO_PASSWORD}@data.pgkic.mongodb.net/electricity_data?retryWrites=true&w=majority&appName=data`;

const cache = {
    data: null,
    lastFetch: null
}

async function connectMongo() {
    if (mongoose.connection.readyState === 1) {
        console.log("MongoDB already connected.");
        return;
    }
    try {
        await mongoose.connect(mongoURL);
        console.log("MongoDB connected successfully.");
    } catch (error) {
        console.error('MongoDB connection error:', error);
        return NextResponse.json({ error: 'Database connection error' });
    }
}

export async function GET() {
    const oneDayInMs = 24 * 60 * 60 * 1000;
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    
    const shouldUpdateCache = (hours === 0 && minutes === 1) || (hours === 14 && minutes === 6);

    if (cache.data && cache.lastFetch && !shouldUpdateCache) {
        console.log("Serving from cache.");
        return NextResponse.json(cache.data);
    } 

    await connectMongo();

    try {
        console.log("Fetching data from MongoDB...");
        const prices = await DataPrices.find(); 

        if (!prices || prices.length === 0) {
            console.log("No data found in MongoDB.");
            return NextResponse.json({ error: 'No data found' });
        }
        
        cache.data = prices;
        cache.lastFetch = now;

        console.log("Data fetched successfully.");
        return NextResponse.json(prices);
    } catch (error) {
        console.error('Data fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch data' });
    }
}
