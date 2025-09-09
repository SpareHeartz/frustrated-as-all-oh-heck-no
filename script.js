document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const ideaDisplay = document.getElementById('idea-display');

    const projectIdeas = [
        "A browser extension that replaces all images on a page with a random cat picture.",
        "A tool that generates abstract art based on the current weather at your location.",
        "A 'code archaeologist' tool that visualizes the history of a file in a Git repository.",
        "A personal CRM to remind you to connect with friends and family.",
        "A 'digital garden' or personal wiki that is publicly accessible.",
        "An app that translates your text into a fictional language like Elvish or Klingon.",
        "A tool that analyzes your Spotify listening history and generates a personalized music festival lineup.",
        "A 'serendipity machine' that recommends random articles, books, or videos.",
        "A collaborative storytelling app where users contribute one sentence at a time.",
        "A tool that gamifies your daily habits, turning your to-do list into a role-playing game.",
        "An AI-powered meal planner that suggests recipes based on the ingredients you have.",
        "A dream journal application that uses sentiment analysis to track the emotional tone of your dreams.",
        "A Chrome extension that blocks distracting websites with a puzzle you have to solve.",
        "A tool to create generative music based on real-time weather patterns.",
        "A website that visualizes the real-time, global flow of Wikipedia edits."
    ];

    generateBtn.addEventListener('click', () => {
        const randomIndex = Math.floor(Math.random() * projectIdeas.length);
        const randomIdea = projectIdeas[randomIndex];
        ideaDisplay.innerHTML = `<p>${randomIdea}</p>`;
    });
});
