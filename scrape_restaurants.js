const { ApifyClient } = require('apify');

// Initialize the ApifyClient with your API token
// Replace 'YOUR_APIFY_TOKEN_HERE' with your actual Apify API token
const client = new ApifyClient({
    token: 'YOUR_APIFY_TOKEN_HERE',
});

async function scrapeRestaurants() {
    // Prepare the actor input
    const runInput = {
        queries: "restaurant",
        location: "United States",
        maxResults: 5,
        includeWebResults: true,
        language: "en",
    };

    // Run the actor and wait for it to finish
    const run = await client.actor('apify/google-maps-scraper').call(runInput);

    // Fetch and print actor results from the run's dataset (if any)
    console.log('Results from dataset');
    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    console.log(items);

    // Save to file
    await client.keyValueStore('restaurant-data').setValue('restaurants', items);
    console.log('Data saved to key-value store');
}

scrapeRestaurants().catch(err => {
    console.error(err);
    process.exit(1);
});