import mongoose from 'mongoose';
import DataPrices from '../../models/mongoSchema'; 
import { NextResponse } from 'next/server';
const mongoURL = `mongodb+srv://${process.env.MONGO_USERNAME}:${process.env.MONGO_PASSWORD}@data.pgkic.mongodb.net/electricity_data?retryWrites=true&w=majority&appName=data`;
 
const cache = {
    data: null,
    lastFetch: null
}

export const dynamic = "force-dynamic";

async function connectMongo() {
    if (mongoose.connection.readyState === 1) {
        console.log("MongoDB already connected.");
        return;
    }
    try {
     console.log("Mongo URL username exists:", process.env.MONGO_USERNAME);
console.log("Mongo URL password exists:", process.env.MONGO_PASSWORD);
console.log("Mongo readyState:", mongoose.connection.readyState);
        await mongoose.connect(mongoURL);
        console.log("MongoDB connected successfully.");
    } catch (error) {
        console.error('MongoDB connection error:', error);
        return NextResponse.json({ error: 'Database connection error' });
    }
}

function shouldUpdateCache(lastFetch) {
    const now = new Date();
    const requiredTimes = [
        new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 1), // 00:01 today
        new Date(now.getFullYear(), now.getMonth(), now.getDate(), 14, 6) // 14:06 today
    ];
    
    if (lastFetch) {
        for (const time of requiredTimes) {
            const timeDifference = Math.abs(lastFetch - time);
            if (timeDifference < 60 * 1000) { // within 1 minute
                return false; // Cache is fresh
            }
        }
    }
    return true; 
}

export async function GET() {
    
    const now = new Date();
    
    if (cache.data && cache.lastFetch && !shouldUpdateCache(cache.lastFetch)) {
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
         return NextResponse.json(
        {
            error: 'Failed to fetch data',
            details: error.message
        },
        { status: 500 }
    );
    }
}
