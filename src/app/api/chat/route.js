import { NextResponse } from 'next/server';
import { RESTAURANTS } from '@/data/restaurants';

export async function POST(req) {
  try {
    const { message } = await req.json();
    const text = message.toLowerCase();
    
    let responseText = "I analyze taste patterns. Try spinning the wheel to discover something new, or tell me your mood!";

    if (text.includes('budget') || text.includes('cheap')) {
      const budgetOptions = RESTAURANTS.filter(r => r.price === '$').map(r => r.restaurantName).join(' and ');
      responseText = `For a friendly budget, I highly recommend ${budgetOptions}. They are rated exactly for value and taste!`;
    } 
    else if (text.includes('spicy')) {
      responseText = `If you want spice, Cyber Noodle Bar's "Spicy Tonkotsu Ramen" will light up your taste sensors.`;
    }
    else if (text.includes('what') || text.includes('recommend')) {
      const random = RESTAURANTS[Math.floor(Math.random() * RESTAURANTS.length)];
      responseText = `Based on current network trends, you should definitely try ${random.dishName} at ${random.restaurantName}.`;
    }
    else if (text.includes('vegan') || text.includes('healthy')) {
      responseText = `Green Matrix serves the best Avocado Quinoa Bowl. Fast, healthy, and optimized for human fuel.`;
    }

    return NextResponse.json({ response: responseText });
  } catch (error) {
    return NextResponse.json({ response: 'My databanks are currently offline.' }, { status: 500 });
  }
}
