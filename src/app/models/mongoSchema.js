import mongoose from 'mongoose';
const { Schema } = mongoose;

const currentYear = new Date().getFullYear();
const previousYear = currentYear - 1;
const theYearBeforeThat = currentYear - 2;
const theYearBeforeThatThat = currentYear - 3;

const yearPricesSchema = new Schema({
    [theYearBeforeThatThat]: { type: Number, required: true },
    [theYearBeforeThat]: { type: Number, required: true },
    [previousYear]: { type: Number, required: true },
    [currentYear]: { type: Number, required: true }
}, { _id: false }); 

const hourlyPricesSchema = new Schema({
    "klo 01": { type: yearPricesSchema, required: true },
    "klo 02": { type: yearPricesSchema, required: true },
    "klo 03": { type: yearPricesSchema, required: true },
    "klo 04": { type: yearPricesSchema, required: true },
    "klo 05": { type: yearPricesSchema, required: true },
    "klo 06": { type: yearPricesSchema, required: true },
    "klo 07": { type: yearPricesSchema, required: true },
    "klo 08": { type: yearPricesSchema, required: true },
    "klo 09": { type: yearPricesSchema, required: true },
    "klo 10": { type: yearPricesSchema, required: true },
    "klo 11": { type: yearPricesSchema, required: true },
    "klo 12": { type: yearPricesSchema, required: true },
    "klo 13": { type: yearPricesSchema, required: true },
    "klo 14": { type: yearPricesSchema, required: true },
    "klo 15": { type: yearPricesSchema, required: true },
    "klo 16": { type: yearPricesSchema, required: true },
    "klo 17": { type: yearPricesSchema, required: true },
    "klo 18": { type: yearPricesSchema, required: true },
    "klo 19": { type: yearPricesSchema, required: true },
    "klo 20": { type: yearPricesSchema, required: true },
    "klo 21": { type: yearPricesSchema, required: true },
    "klo 22": { type: yearPricesSchema, required: true },
    "klo 23": { type: yearPricesSchema, required: true },
    "klo 24": { type: yearPricesSchema, required: true }
}, { _id: false });


const pricesSchema = new Schema({
    _id: { type: String, required: true },
    hourlyPrices: { type: hourlyPricesSchema, required: true }
}, { collection: 'prices' });

const DataPrices = mongoose.models['prices'] || mongoose.model('prices', pricesSchema);

module.exports = DataPrices;

