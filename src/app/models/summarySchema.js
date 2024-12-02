import mongoose from 'mongoose';
const { Schema } = mongoose;

const currentYear = new Date().getFullYear();
const previousYear = currentYear - 1;
const theYearBeforeThat = currentYear - 2;
const theYearBeforeThatThat = currentYear - 3;

const summarySchema = new Schema({
    [currentYear]: {
        min: { type: Number, required: true },
        max: { type: Number, required: true },
        average: { type: Number, required: true }
    },
    [previousYear]: {
        min: { type: Number, required: true },
        max: { type: Number, required: true },
        average: { type: Number, required: true }
    },
    [theYearBeforeThat]: {
        min: { type: Number, required: true },
        max: { type: Number, required: true },
        average: { type: Number, required: true }
    },
    [theYearBeforeThatThat]: {
        min: { type: Number, required: true },
        max: { type: Number, required: true },
        average: { type: Number, required: true }
    },
    _id: { type: String, required: false },  
}, { collection: 'summary' });


const DataSummary = mongoose.models.summary || mongoose.model('summary', summarySchema);

module.exports = DataSummary;
