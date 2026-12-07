const texts = [
    {
        "id": 1,
        "text": "Learning a new skill takes time, patience, and consistent effort. Every small improvement brings you closer to your goal. It is important to stay curious, practice regularly, and learn from your mistakes. Success does not happen overnight, but dedication and hard work can make a big difference."
    },
    {
        "id": 2,
        "text": "Technology has changed the way we live, work, and communicate. People can now access information within seconds and connect with others from different parts of the world. Although these tools make life easier, using them wisely is important to maintain a healthy balance between digital activities and real life."
    },
    {
        "id": 3,
        "text": "A good morning routine can improve your mood and productivity throughout the day. Starting with a glass of water, eating a healthy breakfast, and planning your tasks can help you feel more organized. Simple habits may seem small, but repeating them every day can create positive changes over time."
    },
    {
        "id": 4,
        "text": "Programming is not only about writing code; it is also about solving problems and thinking logically. Developers often spend more time understanding a problem than actually writing the solution. Breaking large tasks into smaller steps makes complicated projects easier to manage and helps create more reliable applications."
    },
    {
        "id": 5,
        "text": "Traveling allows people to explore new places, meet different people, and discover new cultures. Every journey brings new experiences and memories. Sometimes, the simplest moments become the most unforgettable."
    },
    {
        "id": 6,
        "text": "The internet has become an essential part of modern life. It helps students learn new skills, allows businesses to reach more customers, and makes communication faster than ever. However, spending too much time online can affect our daily routines. Finding a balance between technology and real-world activities is important for a healthy lifestyle."
    },
    {
        "id": 7,
        "text": "Reading books is a great way to expand knowledge and improve imagination. Every book introduces new ideas, different experiences, and interesting perspectives. Some people enjoy reading stories, while others prefer learning about science or history. No matter what you choose, reading regularly can help develop your vocabulary and thinking skills."
    },
    {
        "id": 8,
        "text": "Learning a programming language can be challenging at first, especially when concepts seem difficult to understand. The best way to improve is by practicing regularly and building small projects. Mistakes are a natural part of the process, and every error provides an opportunity to learn something new. With patience and consistency, progress becomes easier to notice."
    },
    {
        "id": 9,
        "text": "Healthy habits play an important role in improving our quality of life. Getting enough sleep, drinking water, eating balanced meals, and staying physically active can make a significant difference. Small changes in daily routines may not seem important at first, but maintaining them over time can lead to better physical and mental well-being."
    },
    {
        "id": 10,
        "text": "Working with other people can teach us valuable skills that are difficult to develop alone. Teamwork requires communication, patience, and respect for different opinions. When everyone shares ideas and contributes to a common goal, complicated tasks become easier. A successful team is not only about individual talent but also about cooperation and trust."
    }
]

function getRandomTexts() {
    const randomIndex = Math.floor(Math.random() * texts.length);

    return texts[randomIndex].text;
};

function displayText() {
    const currentText = getRandomTexts();

    let textHtml = '';
    textHtml += `
        <p>${currentText}</p>

        <button class="js-restart">
            <i class="fa-solid fa-rotate-right restart-icon"></i>
        </button>
    `
    document.querySelector('.js-text').
        innerHTML = textHtml;

};

displayText();


















function toolTip() {
    const restartBtn = document.querySelector('.js-restart');
    restartBtn.addEventListener('mouseenter', () => {
        const tooltip = document.createElement("div");

        tooltip.classList.add('tooltip');
        tooltip.textContent = 'Restart Text';

        restartBtn.appendChild(tooltip);
    });

    restartBtn.addEventListener('mouseleave', () => {
        const tooltip = document.querySelector('.tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    });
};

toolTip();