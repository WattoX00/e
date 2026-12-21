/* English Learning App

    Author: WattoX00
    Date:   25/02/2024
*/
document.addEventListener('DOMContentLoaded', function () {
    var elements = document.querySelectorAll('.fade-target');
    
    elements.forEach(function(element) {
      element.classList.add('fade-in');
    });
    const toggleThemeButton = document.getElementById('toggleThemeButton');

    toggleThemeButton.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        if (document.body.classList.contains('dark-theme')) {
            toggleThemeButton.textContent = '☀️';
        } else {
            toggleThemeButton.textContent = '🌙';
        }
    });
    document.getElementById('menuToggle').addEventListener('click', toggleSlidingMenu);
    document.getElementById('menuBackdrop').addEventListener('click', closeSlidingMenu);
    document.getElementById('backToCategories').addEventListener('click', showTopicCategories);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeSlidingMenu();
        }
    });
    const footerContainer = document.getElementById('footerContainer');
    const footerArrow = document.getElementById('footerArrow');
    let isFooterVisible = true;

    footerArrow.addEventListener('click', function () {
        isFooterVisible = !isFooterVisible;
        toggleFooterVisibility();
    });

    footerContainer.addEventListener('click', function () {
        isFooterVisible = false;
        toggleFooterVisibility();
    });

    function toggleFooterVisibility() {
        footerContainer.classList.toggle('active', isFooterVisible);
        footerArrow.classList.toggle('hidden', isFooterVisible);
    }
});
    let lines;
    let currentLineIndexStorage = 0;
    let correctCountStorage = 0;
    let currentLineIndex = 0;
    let correctCount = 0;
    let startTime;
    let timerInterval;

function loadDictionary(dictionaryUrl) {
    fetch(dictionaryUrl)
        .then(response => response.text())
        .then(content => {
            lines = content.split('\n');
            shuffleArray(lines);
            displayContent(lines[currentLineIndex]);

            startTime = new Date().getTime();
            timerInterval = setInterval(updateTimer, 1000);

            const userInput = document.getElementById('userInput');
            const outputContainer = document.getElementById('outputContainer');
            const showResultLink = document.getElementById('showResultLink');
            const wordCounter = document.getElementById('wordCounter');
            const timer = document.getElementById('timer');
            const output = document.getElementById('output');
            const previousWords = document.getElementById('previousWords');
            outputContainer.style.display = 'block';
            userInput.style.display = 'block';
            showResultLink.style.display = 'none';
            wordCounter.style.display = 'block'
            timer.style.display = 'block';
            output.style.display = 'block'
            previousWords.style.display = 'block';
        })
}

function updateTimer() {
    const currentTime = new Date().getTime();
    const elapsedTime = Math.floor((currentTime - startTime) / 1000);
    const minutes = Math.floor(elapsedTime / 60);
    const seconds = elapsedTime % 60;
    document.getElementById('timer').textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}
function readFile() {
    const fileInput = document.getElementById('fileInput');
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const reader = new FileReader();

        reader.onload = function (e) {
            const content = e.target.result;
            lines = content.split('\n');
            shuffleArray(lines);
            displayContent(lines[currentLineIndex]);
            startTime = new Date().getTime();
            timerInterval = setInterval(updateTimer, 1000);

            const userInput = document.getElementById('userInput');
            userInput.style.display = 'block';
            userInput.value = '';
        };
        reader.readAsText(file);
    }

}

        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
        }

function displayContent(content) {
            const outputDiv = document.getElementById('output');
            const previousWordsDiv = document.getElementById('previousWords');
            const previousAnswerLettersDiv = document.getElementById('previousAnswerLetters');
            const words = content.split('/');
            outputDiv.textContent = `${words[0]} - `;
            const previousLine = currentLineIndex > 0 ? lines[currentLineIndex - 1] : '';
            previousWordsDiv.textContent = `${formatPreviousWords(previousLine)}`;
            const previousExpected = previousLine ? previousLine.split('/')[1].replace(';', '').trim() : '';
            previousAnswerLettersDiv.innerHTML = previousLine
                ? formatLetterFeedback(document.getElementById('userInput').value, previousExpected)
                : '';

            previousWordsDiv.classList.remove('correct', 'incorrect');
            if (previousLine && isPreviousLineCorrect(previousLine)) {
                previousWordsDiv.classList.add('correct');
            } else if (previousLine) {
                previousWordsDiv.classList.add('incorrect');
            }
            document.getElementById('wordCounter').textContent = `${currentLineIndex + 1}/${correctCount}`;
        }

        function formatPreviousWords(line) {
            if (!line) return '';
            const words = line.split('/');
            const hun = words[0].trim();
            const eng = words[1].replace(';', '').trim();
            return `${hun} - ${eng}`;
        }

        function isPreviousLineCorrect(line) {
            const words = line.split('/');
            const expectedTranslation = words[1].replace(';', '').trim();
            return document.getElementById('userInput').value.toLowerCase() === expectedTranslation.toLowerCase();
        }

function processNextLine() {
    const userInput = document.getElementById('userInput').value;
    const currentLine = lines[currentLineIndex];

    if (currentLine) {
        const words = currentLine.split('/');
        const expectedTranslation = words[1].replace(';', '').trim();
        const isCorrect = userInput.toLowerCase() === expectedTranslation.toLowerCase();

        const storedWords = JSON.parse(localStorage.getItem('storedWords')) || [];
        storedWords.push({
            hun: words[0].trim(),
            eng: expectedTranslation,
            isCorrect: isCorrect
        });
        localStorage.setItem('storedWords', JSON.stringify(storedWords));

        if (isCorrect) {
            correctCount++;
        }
        currentLineIndex++;

        if (currentLineIndex < lines.length) {
            displayContent(lines[currentLineIndex]);
            document.getElementById('userInput').value = '';
        } else {
            if (currentLineIndex === lines.length) {
                clearInterval(timerInterval);
                updateTimer();    
                const showResultLink = document.getElementById('showResultLink');
                showResultLink.style.display = 'block';
                lines = [];
                currentLineIndexStorage = currentLineIndex;
                correctCountStorage = correctCount;
                currentLineIndex = 0;
                correctCount = 0;
                const userInput = document.getElementById('userInput');
                const output = document.getElementById('output');
                const previousWords = document.getElementById('previousWords');
                const previousAnswerLetters = document.getElementById('previousAnswerLetters');
                previousWords.textContent = `${words[0].trim()} - ${expectedTranslation}`;
                previousWords.classList.remove('correct', 'incorrect');
                previousWords.classList.add(isCorrect ? 'correct' : 'incorrect');
                previousAnswerLetters.innerHTML = formatLetterFeedback(userInput.value, expectedTranslation);
                previousWords.style.display = 'block';
                previousAnswerLetters.style.display = 'block';
                userInput.style.display = 'none';
                output.style.display = 'none';
                document.getElementById('userInput').value = '';
            }
        }
    }
}
function displayStoredWords() {
    const storedWords = JSON.parse(localStorage.getItem('storedWords')) || [];

    const accuracyPercentage = currentLineIndexStorage === 0 ? 0 : ((correctCountStorage / currentLineIndexStorage) * 100).toFixed(2);

    const elapsedTimeInSeconds = Math.floor((new Date().getTime() - startTime) / 1000);
    const minutes = Math.floor(elapsedTimeInSeconds / 60);
    const seconds = elapsedTimeInSeconds % 60;
    let resultsHTML = '';
    storedWords.forEach((word, index) => {
        const wordNumber = index + 1;
        resultsHTML += `<div class="${word.isCorrect ? 'correct' : 'incorrect'}">${wordNumber}. ${escapeHTML(word.hun)} - ${escapeHTML(word.eng)}</div>`;
    });

    const resultWindow = window.open('');
    resultWindow.document.head.innerHTML = `
    <link rel="icon" type="image/x-icon" href="uk.png"/>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Result</title>
        <style>
            body {
                background: rgb(36, 39, 41);
                color: #fff;
                font-family: Arial, sans-serif;
                text-align: center;
                padding: 20px;
            }

            h1 {
                color: #ffd700;
            }

            .accuracy-info {
                margin-bottom: 20px;
            }

            .correct {
                color: #00ff00;
                font-weight: bold;
            }

            .incorrect {
                color: #ff0000;
            }

        </style>
    `;

    resultWindow.document.body.innerHTML = `   
        <h1>Results</h1>
        <div class="accuracy-info">
            Total Words: ${currentLineIndexStorage}
            <br>Accuracy: ${accuracyPercentage}%
            <br>Elapsed Time: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}
        </div>
        <div id="resultContainer">${resultsHTML}</div>
    `;
    localStorage.removeItem('storedWords');
    const userInput = document.getElementById('userInput');
    const outputContainer = document.getElementById('outputContainer');
    const wordCounter = document.getElementById('wordCounter');
    const timer = document.getElementById('timer');
    outputContainer.style.display = 'none';
    userInput.style.display = 'none';
    wordCounter.style.display = 'none'
    timer.style.display = 'none';
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

function formatLetterFeedback(answer, expected) {
    const answerCharacters = Array.from(answer);
    const expectedCharacters = Array.from(expected);

    return answerCharacters.map((character, index) => {
        const isMatching = expectedCharacters[index] !== undefined &&
            character.toLowerCase() === expectedCharacters[index].toLowerCase();
        const colorClass = isMatching ? 'letter-correct' : 'letter-incorrect';
        return `<span class="${colorClass}">${escapeHTML(character)}</span>`;
    }).join('');
}

        function checkEnter() {
            if (event.key === 'Enter') {
                processNextLine();
            }
        }

function selectDictionary(dictionaryUrl,fileName) {
    loadDictionary(dictionaryUrl);
    closeSlidingMenu();
    document.getElementById('welcomeMessage').textContent = `${currentDirectoryName}: ${fileName}`;
}

let currentDirectoryName = '';

function loadFileList() {
    const githubRepoUrl = 'https://api.github.com/repos/WattoX00/Eng_learning/contents/dictionaries';
    const fileList = document.getElementById('fileList');
    fileList.replaceChildren();
    showMenuStatus('Loading categories...');

    fetch(githubRepoUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Unable to load categories (${response.status})`);
            }
            return response.json();
        })
        .then(data => {
            if (!Array.isArray(data)) {
                throw new Error('The categories response was not a list');
            }
            const categories = data.filter(item => item.type === 'dir');
            categories.forEach(item => {
                const listItem = document.createElement('li');
                const button = document.createElement('button');
                button.type = 'button';
                button.textContent = item.name;
                button.addEventListener('click', () => {
                    currentDirectoryName = item.name;
                    showTopics(item.name);
                    loadTextFiles(item.name);
                });
                listItem.appendChild(button);
                fileList.appendChild(listItem);
            });
            showMenuStatus(categories.length ? '' : 'No categories are available.');
        })
        .catch(error => {
            console.error('Error loading categories:', error);
            showMenuStatus('Unable to load categories. Please try again.');
        });
}

function loadTextFiles(directory) {
    const githubRepoUrl = `https://api.github.com/repos/WattoX00/Eng_learning/contents/dictionaries/${encodeURIComponent(directory)}`;
    const textFileList = document.getElementById('textFileList');
    textFileList.replaceChildren();
    showMenuStatus('Loading topics...');

    fetch(githubRepoUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Unable to load topics (${response.status})`);
            }
            return response.json();
        })
        .then(data => {
            if (!Array.isArray(data)) {
                throw new Error('The topics response was not a list');
            }
            const topics = data.filter(item => item.type === 'file' && item.name.endsWith('.txt'));
            topics.forEach(item => {
                const listItem = document.createElement('li');
                const button = document.createElement('button');
                button.type = 'button';
                button.textContent = item.name;
                button.addEventListener('click', () => selectDictionary(item.download_url, item.name));
                listItem.appendChild(button);
                textFileList.appendChild(listItem);
            });
            showMenuStatus(topics.length ? '' : 'No topics are available in this category.');
        })
        .catch(error => {
            console.error('Error loading topics:', error);
            showMenuStatus('Unable to load topics. Please try again.');
        });
}

function showTopicCategories() {
    document.getElementById('topicCategories').hidden = false;
    document.getElementById('textFilesContainer').hidden = true;
    showMenuStatus('');
}

function showTopics(category) {
    document.getElementById('topicCategories').hidden = true;
    document.getElementById('textFilesContainer').hidden = false;
    document.getElementById('selectedCategory').textContent = category;
}

function showMenuStatus(message) {
    const menuStatus = document.getElementById('menuStatus');
    menuStatus.textContent = message;
    menuStatus.hidden = !message;
}

function toggleSlidingMenu() {
    const slidingMenu = document.getElementById('slidingMenu');
    if (slidingMenu.classList.contains('is-open')) {
        closeSlidingMenu();
        return;
    }

    slidingMenu.classList.add('is-open');
    slidingMenu.setAttribute('aria-hidden', 'false');
    const menuToggle = document.getElementById('menuToggle');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.textContent = '× Close';
    document.getElementById('menuBackdrop').hidden = false;
    showTopicCategories();
    loadFileList();
}

function closeSlidingMenu() {
    const slidingMenu = document.getElementById('slidingMenu');
    slidingMenu.classList.remove('is-open');
    slidingMenu.setAttribute('aria-hidden', 'true');
    const menuToggle = document.getElementById('menuToggle');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰ Menu';
    document.getElementById('menuBackdrop').hidden = true;
}