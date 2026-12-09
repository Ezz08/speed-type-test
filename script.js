let currentText = '';
let mistakes = [];

const texts = [
    {
        id: 1,
        text: "Learning a new skill takes time, patience, and consistent effort. Every small improvement brings you closer to your goal. It is important to stay curious, practice regularly, and learn from your mistakes. Success does not happen overnight, but dedication and hard work can make a big difference. Setting clear goals can help you stay focused and motivated throughout your journey. Sometimes you may feel that you are not making enough progress, especially when you compare yourself with others. However, everyone has a different learning speed and faces different challenges. Instead of worrying about how quickly you are improving, focus on becoming a little better every day. Try to build a routine that gives you enough time to practice without feeling overwhelmed. Take breaks when necessary, review what you have learned, and celebrate even the smallest achievements. Remember that every expert was once a beginner who decided not to give up. The most important thing is to keep moving forward, even when progress feels slow. With enough patience and determination, the effort you make today can create opportunities that you never imagined before."
    },
    {
        id: 2,
        text: "Technology has changed the way we live, work, and communicate. Every day, new inventions make our lives easier and create opportunities for people around the world. Understanding technology is becoming an important skill in modern society. From smartphones and computers to artificial intelligence and cloud services, digital tools are changing almost every industry. People can now attend online classes, work remotely, communicate with friends across different countries, and access enormous amounts of information within seconds. Businesses use technology to improve their services, organize information, and understand customer needs. Hospitals depend on modern systems to manage medical records and support doctors in their daily work. Even simple activities, such as shopping, paying bills, and booking appointments, have become faster because of digital platforms. However, technology also creates challenges related to privacy, security, and the accuracy of online information. People should learn how to use digital tools responsibly and protect their personal data. As technology continues to develop, learning how to understand and adapt to these changes will become even more important. The future will offer many opportunities to those who remain curious and willing to learn."
    },
    {
        id: 3,
        text: "Programming is not just about writing code. It is about solving problems, thinking logically, and finding better ways to build useful things. A good programmer learns from mistakes and keeps improving with every project. Sometimes a simple problem can require hours of thinking and testing before finding the right solution. Understanding the problem should always come before writing the first line of code. Breaking a large task into smaller steps makes it easier to manage and helps developers avoid unnecessary complexity. Reading documentation, asking questions, and practicing regularly are all important parts of becoming a better programmer. When an error appears, it is important to understand why it happened instead of simply copying a solution from somewhere else. Debugging teaches developers how their programs work and helps them become more confident. Building real projects is one of the best ways to turn theoretical knowledge into practical experience. Every project introduces new challenges and provides an opportunity to learn something different. Over time, developers become better at organizing their code, choosing suitable tools, and designing reliable applications. Programming requires patience, creativity, and a willingness to solve problems that do not always have obvious answers."
    },
    {
        id: 4,
        text: "Time is one of the most valuable resources we have. Once a moment passes, we cannot get it back. Managing time wisely helps us achieve our goals, reduce stress, and make room for the things that truly matter. Planning your day can make difficult tasks feel easier and more organized. Before starting your work, try to identify the most important things that need your attention. Dividing large responsibilities into smaller tasks can help you avoid feeling overwhelmed. It is also useful to estimate how much time each activity might require and leave some extra time for unexpected situations. Many people lose valuable hours because they constantly check their phones or switch between different activities. Although taking short breaks is important, unnecessary distractions can make simple tasks take much longer than expected. Learning to focus on one thing at a time can improve both productivity and the quality of your work. You should also remember that being productive does not mean working every minute of the day. Rest, sleep, and spending time with family and friends are important parts of a balanced life. Small improvements in your daily routine can help you become more organized and achieve meaningful results without unnecessary pressure."
    },
    {
        id: 5,
        text: "Reading books can open doors to new ideas and different perspectives. It helps us develop our imagination, improve our vocabulary, and understand the world around us. Even a few pages every day can make a meaningful difference. Books allow us to explore places we have never visited and learn from people we may never meet. Some books introduce us to scientific discoveries, while others explain historical events, personal experiences, or imaginary worlds. Reading also improves concentration because it encourages us to focus on one subject for an extended period. Unlike short videos and quick social media posts, books often require patience and deeper thinking. Developing a reading habit does not mean finishing several books every week. You can begin with a few pages each evening and gradually increase the amount of time you spend reading. Choosing subjects that genuinely interest you makes the experience more enjoyable. It can also be useful to write down important ideas or discuss what you have learned with other people. Every book offers an opportunity to discover something new, question old assumptions, and understand different points of view. Over time, reading can become more than a hobby; it can become a powerful way to invest in your knowledge and personal growth."
    },
    {
        id: 6,
        text: "The internet connects millions of people and gives them access to information from almost anywhere. However, using it responsibly is important. We should always think carefully about the information we read and share online. Not everything published on the internet is accurate, and some websites may contain misleading information. Learning how to recognize trustworthy sources can help people make better decisions. Protecting personal data is another important responsibility. Using strong passwords, enabling additional security options, and avoiding suspicious links can reduce the risk of online attacks. People should also be careful about sharing private information with unknown websites or individuals. Social media platforms make communication easier, but spending too much time on them can affect concentration and daily routines. It is important to find a healthy balance between online activities and real-life experiences. The internet can also be an excellent place to learn new skills, discover educational resources, and communicate with people who share similar interests. Students can use online libraries, programming tutorials, and educational platforms to improve their knowledge. When used wisely, the internet provides countless opportunities for education, communication, creativity, and professional development. The key is to understand its advantages while remaining aware of its risks."
    },
    {
        id: 7,
        text: "Consistency is often more important than motivation. Some days will be difficult, and progress may seem slow. But continuing to work toward your goals, even with small steps, can lead to remarkable results over time. Building good habits requires patience and discipline, especially when you do not see immediate improvements. Many people start new projects with great excitement, but they lose interest when the first difficulties appear. This is why creating a realistic routine is often more effective than depending entirely on motivation. Instead of waiting for the perfect moment, try to make progress with the time and resources you already have. If a task feels too difficult, divide it into smaller activities that are easier to complete. Tracking your progress can also help you understand how far you have come and identify areas that need improvement. Mistakes should not be treated as reasons to stop trying. They are valuable opportunities to discover what does not work and find better solutions. A little effort repeated every day can eventually create significant changes in your life. The results may not appear immediately, but patience and consistency can turn small actions into meaningful achievements."
    },
    {
        id: 8,
        text: "A healthy lifestyle includes regular exercise, enough sleep, and balanced nutrition. Taking care of your body can improve your energy, concentration, and overall well-being. Small daily habits can create lasting positive changes. Drinking enough water, eating different types of healthy food, and staying physically active are simple ways to support your health. Regular movement does not always require spending hours at the gym. Walking, cycling, swimming, and simple exercises at home can all contribute to a more active lifestyle. Getting enough rest is equally important because your body needs time to recover and prepare for the next day. Sleep also plays an important role in memory, learning, and concentration. Another important part of a healthy routine is managing stress. Spending time outdoors, enjoying a hobby, and talking with people you trust can help you feel more relaxed. It is also useful to avoid comparing your progress with other people because every individual has different needs and abilities. You do not need to change everything at once. Starting with small steps and maintaining realistic habits can make a healthy lifestyle easier to follow. Over time, these choices can improve your daily energy and help you feel more comfortable with your routine."
    },
    {
        id: 9,
        text: "Working with a team teaches us how to communicate, share ideas, and solve problems together. Everyone brings different skills and experiences. Respecting these differences helps create better solutions and stronger relationships. Good teamwork requires trust, responsibility, and a willingness to listen to other opinions. At the beginning of a project, team members should understand the main goal and agree on the responsibilities of each person. Dividing tasks according to individual skills can make the work more organized and efficient. However, communication should continue throughout the entire project. Regular discussions help everyone understand what has been completed and what still needs attention. Sometimes people may disagree about the best way to solve a problem, but discussing different ideas respectfully can lead to better decisions. Team members should also be willing to support each other when someone faces difficulties. A successful team is not simply a group of people working at the same time; it is a group of individuals who understand their shared responsibility. When everyone contributes, communicates clearly, and works toward the same goal, even challenging projects become easier to complete. These experiences also help people develop skills that are valuable in education and professional careers."
    },
    {
        id: 10,
        text: "The future belongs to people who are willing to learn and adapt. The world is constantly changing, and new challenges appear every day. Staying curious and developing new skills can help us face these challenges with confidence. Education does not stop when we finish school or university; learning continues throughout our lives. New technologies, different industries, and changing opportunities require people to remain flexible and open-minded. A skill that is valuable today may need to be improved or updated in the future. This is why successful people often spend time exploring new ideas and learning from different experiences. Reading, taking courses, building projects, and communicating with experienced individuals can all support personal development. It is also important to understand that failure is a normal part of trying something new. Every unsuccessful attempt can provide useful information and help us make better decisions next time. Instead of being afraid of change, we should see it as an opportunity to grow, explore new ideas, and discover what we are capable of achieving. The future may be uncertain, but continuous learning gives us the knowledge and confidence needed to handle unexpected situations. Every new experience can become a valuable step toward a better future."
    }
];

function getRandomTexts() {
    const randomIndex = Math.floor(Math.random() * texts.length);
    return texts[randomIndex].text;
}


function displayText() {
    currentText = getRandomTexts();
    mistakes = [];

    let textHtml = `
        <p class="js-paragraph">${currentText}</p>

        <button class="js-restart">
            <i class="fa-solid fa-rotate-right restart-icon"></i>
        </button>

        <textarea class="js-input"></textarea>
    `;

    document.querySelector('.js-text').innerHTML = textHtml;

    displayCharacters();
}


displayText();


function restartTest() {
    document.querySelector('.js-text')
        .addEventListener('click', (event) => {

            if (event.target.closest('.js-restart')) {
                displayText();
            }

        });
}

restartTest();


function displayCharacters() {
    const paragraph = document.querySelector('.js-paragraph');

    paragraph.innerHTML = '';

    for (const char of currentText) {
        const span = document.createElement('span');
        span.textContent = char;
        paragraph.appendChild(span);
    }
}


function handleTyping() {
    document.querySelector('.js-text')
        .addEventListener('input', (event) => {

            if (!event.target.matches('.js-input')) {
                return;
            }

            const typedText = event.target.value;
            const characters = document.querySelectorAll('.js-paragraph span');

            // Compare Characters
            for (let i = 0; i < characters.length; i++) {

                characters[i].classList.remove('correct', 'wrong');

                if (i < typedText.length) {

                    if (typedText[i] === currentText[i]) {
                        characters[i].classList.add('correct');
                    } else {
                        characters[i].classList.add('wrong');
                        mistakes[i] = true;
                    }

                }
            }

            // Update Caret
            for (let i = 0; i < characters.length; i++) {
                characters[i].classList.remove('current');

                if (i === typedText.length) {
                    characters[i].classList.add('current');
                }
            }

            checkCompletion(typedText);

        });
}

handleTyping();


function checkCompletion(typedText) {
    return typedText === currentText;
}


function toolTip() {
    const textContainer = document.querySelector('.js-text');

    textContainer.addEventListener('mouseover', (event) => {
        const restartBtn = event.target.closest('.js-restart');

        if (restartBtn && !restartBtn.contains(event.relatedTarget)) {

            const tooltip = document.createElement('div');

            tooltip.classList.add('tooltip');
            tooltip.textContent = 'Restart Text';

            restartBtn.appendChild(tooltip);
        }
    });

    textContainer.addEventListener('mouseout', (event) => {
        const restartBtn = event.target.closest('.js-restart');

        if (restartBtn && !restartBtn.contains(event.relatedTarget)) {

            const tooltip = restartBtn.querySelector('.tooltip');

            if (tooltip) {
                tooltip.remove();
            }
        }
    });
}

toolTip();