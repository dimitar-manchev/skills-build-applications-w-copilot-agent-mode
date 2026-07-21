"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const models_1 = require("../models");
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            models_1.User.deleteMany({}),
            models_1.Team.deleteMany({}),
            models_1.Activity.deleteMany({}),
            models_1.LeaderboardEntry.deleteMany({}),
            models_1.Workout.deleteMany({}),
        ]);
        await models_1.User.insertMany([
            {
                name: 'Ava Chen',
                email: 'ava@example.com',
                fitnessGoal: 'Strength',
                age: 29,
                location: 'Austin',
            },
            {
                name: 'Noah Brooks',
                email: 'noah@example.com',
                fitnessGoal: 'Endurance',
                age: 34,
                location: 'Denver',
            },
        ]);
        await models_1.Team.insertMany([
            {
                name: 'Storm Squad',
                members: 6,
                focus: 'HIIT and endurance',
                captain: 'Ava Chen',
            },
            {
                name: 'Peak Pioneers',
                members: 5,
                focus: 'Mobility and recovery',
                captain: 'Noah Brooks',
            },
        ]);
        await models_1.Activity.insertMany([
            {
                type: 'Run',
                duration: 30,
                calories: 320,
                date: '2026-07-20',
                userName: 'Ava Chen',
            },
            {
                type: 'Yoga',
                duration: 45,
                calories: 180,
                date: '2026-07-19',
                userName: 'Noah Brooks',
            },
        ]);
        await models_1.LeaderboardEntry.insertMany([
            {
                rank: 1,
                name: 'Ava Chen',
                score: 980,
                streak: 7,
            },
            {
                rank: 2,
                name: 'Noah Brooks',
                score: 910,
                streak: 4,
            },
        ]);
        await models_1.Workout.insertMany([
            {
                title: 'HIIT Circuit',
                difficulty: 'Intermediate',
                duration: 30,
                focus: 'Cardio',
            },
            {
                title: 'Mobility Flow',
                difficulty: 'Easy',
                duration: 20,
                focus: 'Recovery',
            },
        ]);
        console.log('Database seeding complete');
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
