/* English Learning App

    Author: WattoX00
    Date:   25/02/2024
*/
document.addEventListener('DOMContentLoaded', function () {
    const resultLink = document.getElementById('showResultLink');
    resultLink.addEventListener('click', function (event) {
        event.preventDefault();
        displayStoredWords();
    });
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
            const words = content.split('/');
            outputDiv.textContent = `${words[0]} - `;
            const previousLine = currentLineIndex > 0 ? lines[currentLineIndex - 1] : '';
            previousWordsDiv.textContent = `${formatPreviousWords(previousLine)}`;

            previousWordsDiv.classList.remove('correct', 'incorrect');
            if (previousLine && isPreviousLineCorrect(previousLine)) {
                previousWordsDiv.classList.add('correct');
            } else {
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
            answer: userInput,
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
                userInput.style.display = 'none';
                output.style.display = 'none';
                previousWords.style.display = 'none';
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
    const differenceLegend = storedWords.some(word => !word.isCorrect)
        ? '<p class="difference-legend">Crossed out = extra in your answer; highlighted = missing from your answer.</p>'
        : '';
    storedWords.forEach((word, index) => {
        const wordNumber = index + 1;
        const statusClass = word.isCorrect ? 'correct' : 'incorrect';
        const statusLabel = word.isCorrect ? 'Correct' : 'Missed';
        const prompt = escapeHTML(word.hun);
        const expected = escapeHTML(word.eng);

        if (word.isCorrect) {
            resultsHTML += `
                <article class="result-item correct">
                    <div class="result-heading"><span class="result-status" aria-label="${statusLabel}">✓</span>${wordNumber}. ${prompt} — ${expected}</div>
                </article>`;
            return;
        }

        const differences = highlightDifferences(word.answer || '', word.eng);
        resultsHTML += `
            <article class="result-item ${statusClass}">
                <div class="result-heading"><span class="result-status" aria-label="${statusLabel}">✗</span>${wordNumber}. ${prompt}</div>
                <div class="answer-comparison"><span class="answer-label">Correct:</span> ${differences.expected}</div>
                <div class="answer-comparison"><span class="answer-label">You wrote:</span> ${differences.answer}</div>
            </article>`;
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
                margin: 0;
                padding: 24px;
            }

            h1 {
                color: #ffd700;
                text-align: center;
            }

            .accuracy-info {
                text-align: center;
                margin-bottom: 20px;
            }

            .difference-legend {
                color: #c4cbd2;
                text-align: center;
            }

            #resultContainer {
                display: grid;
                gap: 10px;
                max-width: 760px;
                margin: 0 auto;
            }

            .result-item {
                padding: 12px 16px;
                border-left: 4px solid;
                border-radius: 6px;
                background: rgba(255, 255, 255, 0.06);
            }

            .result-item.correct {
                border-color: #31c66b;
            }

            .result-item.incorrect {
                border-color: #ff6666;
            }

            .result-heading {
                font-weight: bold;
            }

            .correct .result-status {
                color: #31c66b;
            }

            .incorrect .result-status {
                color: #ff6666;
            }

            .result-status {
                display: inline-block;
                width: 1.5em;
            }

            .answer-comparison {
                margin: 8px 0 0 1.5em;
                overflow-wrap: anywhere;
                line-height: 1.5;
            }

            .answer-label {
                color: #c4cbd2;
                font-size: 0.9em;
                font-weight: bold;
            }

            .difference-removed {
                color: #ff8585;
                background: rgba(255, 102, 102, 0.16);
                text-decoration: line-through;
                text-decoration-thickness: 2px;
            }

            .difference-added {
                color: #ffe16b;
                background: rgba(255, 215, 0, 0.16);
                font-weight: bold;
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
        ${differenceLegend}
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

function highlightDifferences(answer, expected) {
    const answerCharacters = Array.from(answer);
    const expectedCharacters = Array.from(expected);
    const answerLength = answerCharacters.length;
    const expectedLength = expectedCharacters.length;

    if (answerLength * expectedLength > 40000) {
        return {
            answer: `<del class="difference-removed">${escapeHTML(answer)}</del>`,
            expected: `<ins class="difference-added">${escapeHTML(expected)}</ins>`
        };
    }

    const lcs = Array.from({ length: answerLength + 1 }, () => new Uint16Array(expectedLength + 1));
    for (let answerIndex = answerLength - 1; answerIndex >= 0; answerIndex--) {
        for (let expectedIndex = expectedLength - 1; expectedIndex >= 0; expectedIndex--) {
            lcs[answerIndex][expectedIndex] = answerCharacters[answerIndex] === expectedCharacters[expectedIndex]
                ? lcs[answerIndex + 1][expectedIndex + 1] + 1
                : Math.max(lcs[answerIndex + 1][expectedIndex], lcs[answerIndex][expectedIndex + 1]);
        }
    }

    const operations = [];
    let answerIndex = 0;
    let expectedIndex = 0;
    while (answerIndex < answerLength || expectedIndex < expectedLength) {
        if (answerIndex < answerLength && expectedIndex < expectedLength &&
            answerCharacters[answerIndex] === expectedCharacters[expectedIndex]) {
            operations.push({ type: 'same', character: answerCharacters[answerIndex] });
            answerIndex++;
            expectedIndex++;
        } else if (answerIndex < answerLength &&
            (expectedIndex === expectedLength || lcs[answerIndex + 1][expectedIndex] >= lcs[answerIndex][expectedIndex + 1])) {
            operations.push({ type: 'removed', character: answerCharacters[answerIndex++] });
        } else {
            operations.push({ type: 'added', character: expectedCharacters[expectedIndex++] });
        }
    }

    function renderSide(side) {
        const visibleTypes = side === 'answer' ? ['same', 'removed'] : ['same', 'added'];
        const differenceType = side === 'answer' ? 'removed' : 'added';
        let html = '';
        let text = '';
        let isDifferent = false;

        function flush() {
            if (!text) return;
            const escapedText = escapeHTML(text);
            html += isDifferent
                ? `<${side === 'answer' ? 'del' : 'ins'} class="difference-${differenceType}">${escapedText}</${side === 'answer' ? 'del' : 'ins'}>`
                : escapedText;
            text = '';
        }

        operations.forEach(operation => {
            if (!visibleTypes.includes(operation.type)) return;
            const operationIsDifferent = operation.type !== 'same';
            if (text && operationIsDifferent !== isDifferent) flush();
            isDifferent = operationIsDifferent;
            text += operation.character;
        });
        flush();
        return html;
    }

    return {
        answer: renderSide('answer'),
        expected: renderSide('expected')
    };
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