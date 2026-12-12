// ==========================================
// 1. global variables
// ==========================================

let currentText = '';
let mistakes = [];
let timeLeft = 30;
let timeInterval;


// ==========================================
// 2. texts array
// ==========================================

const texts = [
    {
        id: 1,
        text: "learning a new skill takes time patience and consistent effort every small improvement brings you closer to your goal it is important to stay curious practice regularly and learn from your mistakes success does not happen overnight but dedication and hard work can make a big difference setting clear goals can help you stay focused and motivated throughout your journey sometimes you may feel that you are not making enough progress especially when you compare yourself with others however everyone has a different learning speed and faces different challenges instead of worrying about how quickly you are improving focus on becoming a little better every day try to build a routine that gives you enough time to practice without feeling overwhelmed take breaks when necessary review what you have learned and celebrate even the smallest achievements remember that every expert was once a beginner who decided not to give up the most important thing is to keep moving forward even when progress feels slow with enough patience and determination the effort you make today can create opportunities that you never imagined before"
    },
    {
        id: 2,
        text: "technology has changed the way we live work and communicate every day new inventions make our lives easier and create opportunities for people around the world understanding technology is becoming an important skill in modern society from smartphones and computers to artificial intelligence and cloud services digital tools are changing almost every industry people can now attend online classes work remotely communicate with friends across different countries and access enormous amounts of information within seconds businesses use technology to improve their services organize information and understand customer needs hospitals depend on modern systems to manage medical records and support doctors in their daily work even simple activities such as shopping paying bills and booking appointments have become faster because of digital platforms however technology also creates challenges related to privacy security and the accuracy of online information people should learn how to use digital tools responsibly and protect their personal data as technology continues to develop learning how to understand and adapt to these changes will become even more important the future will offer many opportunities to those who remain curious and willing to learn"
    },
    {
        id: 3,
        text: "programming is not just about writing code it is about solving problems thinking logically and finding better ways to build useful things a good programmer learns from mistakes and keeps improving with every project sometimes a simple problem can require hours of thinking and testing before finding the right solution understanding the problem should always come before writing the first line of code breaking a large task into smaller steps makes it easier to manage and helps developers avoid unnecessary complexity reading documentation asking questions and practicing regularly are all important parts of becoming a better programmer when an error appears it is important to understand why it happened instead of simply copying a solution from somewhere else debugging teaches developers how their programs work and helps them become more confident building real projects is one of the best ways to turn theoretical knowledge into practical experience every project introduces new challenges and provides an opportunity to learn something different over time developers become better at organizing their code choosing suitable tools and designing reliable applications programming requires patience creativity and a willingness to solve problems that do not always have obvious answers"
    },
    {
        id: 4,
        text: "time is one of the most valuable resources we have once a moment passes we cannot get it back managing time wisely helps us achieve our goals reduce stress and make room for the things that truly matter planning your day can make difficult tasks feel easier and more organized before starting your work try to identify the most important things that need your attention dividing large responsibilities into smaller tasks can help you avoid feeling overwhelmed it is also useful to estimate how much time each activity might require and leave some extra time for unexpected situations many people lose valuable hours because they constantly check their phones or switch between different activities although taking short breaks is important unnecessary distractions can make simple tasks take much longer than expected learning to focus on one thing at a time can improve both productivity and the quality of your work you should also remember that being productive does not mean working every minute of the day rest sleep and spending time with family and friends are important parts of a balanced life small improvements in your daily routine can help you become more organized and achieve meaningful results without unnecessary pressure"
    },
    {
        id: 5,
        text: "reading books can open doors to new ideas and different perspectives it helps us develop our imagination improve our vocabulary and understand the world around us even a few pages every day can make a meaningful difference books allow us to explore places we have never visited and learn from people we may never meet some books introduce us to scientific discoveries while others explain historical events personal experiences or imaginary worlds reading also improves concentration because it encourages us to focus on one subject for an extended period unlike short videos and quick social media posts books often require patience and deeper thinking developing a reading habit does not mean finishing several books every week you can begin with a few pages each evening and gradually increase the amount of time you spend reading choosing subjects that genuinely interest you makes the experience more enjoyable it can also be useful to write down important ideas or discuss what you have learned with other people every book offers an opportunity to discover something new question old assumptions and understand different points of view over time reading can become more than a hobby it can become a powerful way to invest in your knowledge and personal growth"
    },
    {
        id: 6,
        text: "the internet connects millions of people and gives them access to information from almost anywhere however using it responsibly is important we should always think carefully about the information we read and share online not everything published on the internet is accurate and some websites may contain misleading information learning how to recognize trustworthy sources can help people make better decisions protecting personal data is another important responsibility using strong passwords enabling additional security options and avoiding suspicious links can reduce the risk of online attacks people should also be careful about sharing private information with unknown websites or individuals social media platforms make communication easier but spending too much time on them can affect concentration and daily routines it is important to find a healthy balance between online activities and real life experiences the internet can also be an excellent place to learn new skills discover educational resources and communicate with people who share similar interests students can use online libraries programming tutorials and educational platforms to improve their knowledge when used wisely the internet provides countless opportunities for education communication creativity and professional development the key is to understand its advantages while remaining aware of its risks"
    },
    {
        id: 7,
        text: "consistency is often more important than motivation some days will be difficult and progress may seem slow but continuing to work toward your goals even with small steps can lead to remarkable results over time building good habits requires patience and discipline especially when you do not see immediate improvements many people start new projects with great excitement but they lose interest when the first difficulties appear this is why creating a realistic routine is often more effective than depending entirely on motivation instead of waiting for the perfect moment try to make progress with the time and resources you already have if a task feels too difficult divide it into smaller activities that are easier to complete tracking your progress can also help you understand how far you have come and identify areas that need improvement mistakes should not be treated as reasons to stop trying they are valuable opportunities to discover what does not work and find better solutions a little effort repeated every day can eventually create significant changes in your life the results may not appear immediately but patience and consistency can turn small actions into meaningful achievements"
    },
    {
        id: 8,
        text: "a healthy lifestyle includes regular exercise enough sleep and balanced nutrition taking care of your body can improve your energy concentration and overall well being small daily habits can create lasting positive changes drinking enough water eating different types of healthy food and staying physically active are simple ways to support your health regular movement does not always require spending hours at the gym walking cycling swimming and simple exercises at home can all contribute to a more active lifestyle getting enough rest is equally important because your body needs time to recover and prepare for the next day sleep also plays an important role in memory learning and concentration another important part of a healthy routine is managing stress spending time outdoors enjoying a hobby and talking with people you trust can help you feel more relaxed it is also useful to avoid comparing your progress with other people because every individual has different needs and abilities you do not need to change everything at once starting with small steps and maintaining realistic habits can make a healthy lifestyle easier to follow over time these choices can improve your daily energy and help you feel more comfortable with your routine"
    },
    {
        id: 9,
        text: "working with a team teaches us how to communicate share ideas and solve problems together everyone brings different skills and experiences respecting these differences helps create better solutions and stronger relationships good teamwork requires trust responsibility and a willingness to listen to other opinions at the beginning of a project team members should understand the main goal and agree on the responsibilities of each person dividing tasks according to individual skills can make the work more organized and efficient however communication should continue throughout the entire project regular discussions help everyone understand what has been completed and what still needs attention sometimes people may disagree about the best way to solve a problem but discussing different ideas respectfully can lead to better decisions team members should also be willing to support each other when someone faces difficulties a successful team is not simply a group of people working at the same time it is a group of individuals who understand their shared responsibility when everyone contributes communicates clearly and works toward the same goal even challenging projects become easier to complete these experiences also help people develop skills that are valuable in education and professional careers"
    },
    {
        id: 10,
        text: "the future belongs to people who are willing to learn and adapt the world is constantly changing and new challenges appear every day staying curious and developing new skills can help us face these challenges with confidence education does not stop when we finish school or university learning continues throughout our lives new technologies different industries and changing opportunities require people to remain flexible and open minded a skill that is valuable today may need to be improved or updated in the future this is why successful people often spend time exploring new ideas and learning from different experiences reading taking courses building projects and communicating with experienced individuals can all support personal development it is also important to understand that failure is a normal part of trying something new every unsuccessful attempt can provide useful information and help us make better decisions next time instead of being afraid of change we should see it as an opportunity to grow explore new ideas and discover what we are capable of achieving the future may be uncertain but continuous learning gives us the knowledge and confidence needed to handle unexpected situations every new experience can become a valuable step toward a better future"
    }
];


// ==========================================
// 3. text initialization
// ==========================================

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
    document.querySelector('.js-input').focus();
}

function displayCharacters() {
    const paragraph = document.querySelector('.js-paragraph');

    paragraph.innerHTML = '';

    for (const char of currentText) {
        const span = document.createElement('span');
        span.textContent = char;
        paragraph.appendChild(span);
    }
}


// ==========================================
// 4. typing logic
// ==========================================

function handleTyping() {
    document.querySelector('.js-text')
        .addEventListener('input', (event) => {

            if (!event.target.matches('.js-input')) {
                return;
            }

            const typedText = event.target.value;
            const characters = document.querySelectorAll('.js-paragraph span');

            // compare characters
            for (let i = 0; i < characters.length; i++) {

                characters[i].classList.remove('correct', 'wrong');

                if (i < typedText.length) {
                    if (typedText[i] === currentText[i]) {
                        characters[i].classList.add('correct');
                        mistakes[i] = false;
                    } else {
                        characters[i].classList.add('wrong');
                        mistakes[i] = true;
                    }
                } else {
                    mistakes[i] = false;
                }
            }

            // update caret
            for (let i = 0; i < characters.length; i++) {
                characters[i].classList.remove('current');

                if (i === typedText.length) {
                    characters[i].classList.add('current');
                }
            }

            const charCurrent = document.querySelector('.current');

            if (charCurrent) {
                charCurrent.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest'
                });
            }

            if (checkCompletion(typedText)) {
                endTest();
            }

        });
}

function focusInput() {
    document.querySelector('.js-text')
        .addEventListener('click', (event) => {

            if (event.target.closest('.js-restart')) {
                return;
            }

            document.querySelector('.js-input').focus();
        });
}


// ==========================================
// 5. timer and test control
// ==========================================

function startTimer() {
    document.querySelector('.js-text')
        .addEventListener('input', (event) => {

            if (!event.target.matches('.js-input')) {
                return;
            }

            const typedText = event.target.value;

            if (typedText.length === 1 && !timeInterval) {
                timeInterval = setInterval(() => {

                    timeLeft--;

                    document.querySelector('.js-timer').textContent = timeLeft;

                    if (timeLeft === 0) {
                        endTest();
                    }

                }, 1000);
            }

        });
}

function checkCompletion(typedText) {
    return typedText === currentText;
}

function endTest() {
    const input = document.querySelector('.js-input');

    if (input.disabled) {
        return;
    }

    clearInterval(timeInterval);
    timeInterval = null;

    input.disabled = true;

    const typedText = input.value;

    displayResult(typedText);

    // switch screens
    document.querySelector('.js-typing-screen').classList.add('hidden');
    document.querySelector('.js-results').classList.add('active');
}

function resetTest() {
    clearInterval(timeInterval);
    timeInterval = null;

    timeLeft = 30;

    document.querySelector('.js-timer').textContent = timeLeft;

    document.querySelector('.js-results').classList.remove('active');
    document.querySelector('.js-typing-screen').classList.remove('hidden');

    document.querySelector('.js-results').innerHTML = '';

    displayText();
}


// ==========================================
// 6. results calculations
// ==========================================

function calculateCorrectChars(typedText) {
    const correctChars = mistakes
        .slice(0, typedText.length)
        .filter(mistake => mistake === false).length;

    return correctChars;
}

function calculateWrongChars(typedText) {
    const wrongChars = mistakes
        .slice(0, typedText.length)
        .filter(mistake => mistake === true).length;

    return wrongChars;
}

function calculateWpm(typedText) {
    const correctChars = calculateCorrectChars(typedText);
    const elapsedTime = 30 - timeLeft;

    if (elapsedTime === 0) {
        return 0;
    }

    const wpm = correctChars * 60 / 5 / elapsedTime;

    return Math.round(wpm);
}

function calculateAccuracy(typedText) {
    const correctChars = calculateCorrectChars(typedText);

    if (typedText.length === 0) {
        return 0;
    }

    const accuracy = (correctChars / typedText.length) * 100;

    return Math.round(accuracy);
}


// ==========================================
// 7. results display
// ==========================================

function displayResult(typedText) {
    const wpm = calculateWpm(typedText);
    const accuracy = calculateAccuracy(typedText);
    const wrongChars = calculateWrongChars(typedText);

    let resultHtml = '';

    resultHtml += `
        <h2 class="results-title">test results</h2>

        <div class="results-container">

            <div class="result-card">
                <span class="result-label">wpm</span>
                <span class="result-value js-wpm">${wpm}</span>
            </div>

            <div class="result-card">
                <span class="result-label">accuracy</span>
                <span class="result-value js-accuracy">${accuracy}</span>
            </div>

            <div class="result-card">
                <span class="result-label">mistakes</span>
                <span class="result-value js-mistakes">${wrongChars}</span>
            </div>

        </div>

        <button class="js-restart">
            <i class="fa-solid fa-rotate-right restart-icon"></i>
        </button>
    `;

    document.querySelector('.js-results').innerHTML = resultHtml;
}


// ==========================================
// 8. restart functionality
// ==========================================

function restartTest() {
    document.querySelector('.js-text')
        .addEventListener('click', (event) => {

            if (event.target.closest('.js-restart')) {
                resetTest();
            }

        });
}

function tryAgain() {
    document.querySelector('.js-results')
        .addEventListener('click', (event) => {

            if (event.target.closest('.js-restart')) {
                resetTest();
            }

        });
}


// ==========================================
// 9. tooltip
// ==========================================

function toolTip() {
    const textContainer = document.querySelector('.js-text');

    textContainer.addEventListener('mouseover', (event) => {

        const restartBtn = event.target.closest('.js-restart');

        if (restartBtn && !restartBtn.contains(event.relatedTarget)) {

            const tooltip = document.createElement('div');

            tooltip.classList.add('tooltip');
            tooltip.textContent = 'restart text';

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


// ==========================================
// 10. initialize functions
// ==========================================

displayText();

handleTyping();
startTimer();
focusInput();

restartTest();
tryAgain();

toolTip();