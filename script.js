// Show/hide input when checkbox is clicked
document.getElementById('studyCheckbox').addEventListener('change', function() 
{
    document.getElementById('studyInput').style.display = this.checked ? 'flex' : 'none';
});

document.getElementById('exerciseCheckbox').addEventListener('change', function() 
{
    document.getElementById('exerciseInput').style.display = this.checked ? 'flex' : 'none';
});

document.getElementById('readingCheckbox').addEventListener('change', function() 
{
    document.getElementById('readingInput').style.display = this.checked ? 'flex' : 'none';
});

// Calculate productivity score
function calculateScore() {
    let score = 0;
    let tasks = [];

    // Study
    if (document.getElementById('studyCheckbox').checked) {
        let hours = parseFloat(document.getElementById('studyHours').value) || 0;
        let points = Math.min(hours * 15, 35);
        score += points;
        tasks.push(`Study: ${hours} hours - ${Math.round(points)} pts`);
    }

    // Exercise
    if (document.getElementById('exerciseCheckbox').checked) {
        let minutes = parseFloat(document.getElementById('exerciseMinutes').value) || 0;
        let points = Math.min((minutes / 30) * 25, 35);
        score += points;
        tasks.push(`Exercise: ${minutes} mins - ${Math.round(points)} pts`);
    }

    // Reading
    if (document.getElementById('readingCheckbox').checked) {
        let minutes = parseFloat(document.getElementById('readingMinutes').value) || 0;
        let points = Math.min((minutes / 30) * 30, 30);
        score += points;
        tasks.push(`📖 Reading: ${minutes} mins - ${Math.round(points)} pts`);
    }

    score = Math.min(score, 100);

    // Get message based on score
    let messages = {
        0: { emoji: "", level: "Just Started", msg: "You've got this! Start with one task." },
        20: { emoji: "", level: "Beginner", msg: "Great start! Keep going!" },
        40: { emoji: "", level: "Growing", msg: "Nice work! Keep building!" },
        60: { emoji: "", level: "On Fire", msg: "Excellent! You're crushing it!" },
        80: { emoji: "", level: "Exceptional", msg: "Phenomenal! You're unstoppable!" },
        100: { emoji: "", level: "Legendary", msg: "Perfect! You're a champion!" }
    };

    let result;
    if (score >= 80) result = messages[100];
    else if (score >= 60) result = messages[80];
    else if (score >= 40) result = messages[60];
    else if (score >= 20) result = messages[40];
    else if (score > 0) result = messages[20];
    else result = messages[0];

    // Show result
    document.getElementById('emoji').textContent = result.emoji;
    document.getElementById('score').textContent = Math.round(score);
    document.getElementById('message').textContent = result.msg;
    document.getElementById('level').textContent = result.level;
    document.getElementById('tasksList').textContent = tasks.length > 0 ? tasks.join(' | ') : 'Add a task!';
    document.getElementById('result').classList.add('show');
}

// Reset form
function resetForm() {
    document.getElementById('productivityForm').reset();
    document.getElementById('studyInput').style.display = 'none';
    document.getElementById('exerciseInput').style.display = 'none';
    document.getElementById('readingInput').style.display = 'none';
    document.getElementById('result').classList.remove('show');
}
