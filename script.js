let questions = [
    {
        "question": "Wer hat HTML erfunden?",
        "answer_1": "Robbie williams",
        "answer_2": "Lady Gaga",
        "answer_3": "Tim Berners_Lee",
        "answer_4": "Justin Bieber",
        "right_answer": 3
    },
    {
        "question": "Welche Topologie verbindet alle Geräte mit einem zentralen Switch?",
        "answer_1": "Ringtopologie",
        "answer_2": "Bustopologie",
        "answer_3": "Sterntopologie",
        "answer_4": "Baumtopologie",
        "right_answer": 3
    },
    {
        "question": "Wofür steht die Abkürzung IP?",
        "answer_1": "Internet Protocol",
        "answer_2": "Internal Process",
        "answer_3": "Internet Program",
        "answer_4": "Interface Port",
        "right_answer": 1
    },
    {
        "question": "Welches Gerät verbindet mehrere Geräte in einem lokalen Netzwerk?",
        "answer_1": "Router",
        "answer_2": "Switch",
        "answer_3": "Modem",
        "answer_4": "Access Point",
        "right_answer": 2
    },
    {
        "question": "Welche Topologie fällt komplett aus, wenn das zentrale Gerät ausfällt?",
        "answer_1": "Sterntopologie",
        "answer_2": "Ringtopologie",
        "answer_3": "Mesh-Topologie",
        "answer_4": "Bustopologie",
        "right_answer": 1
    },
    {
        "question": "Auf welcher Schicht des OSI-Modells arbeitet ein Router?",
        "answer_1": "Bitübertragungsschicht",
        "answer_2": "Sicherungsschicht",
        "answer_3": "Vermittlungsschicht",
        "answer_4": "Transportschicht",
        "right_answer": 3
    },
    {
        "question": "Wie viele Host-Adressen sind in einem Netzwerk mit der Maske /29 nutzbar?",
        "answer_1": "4",
        "answer_2": "6",
        "answer_3": "8",
        "answer_4": "14",
        "right_answer": 2
    }

];

let currentQuestion = 0;

function init() {
    document.getElementById('all-questions').innerHTML = questions.length;
    showQuestion();
}

function showQuestion(){
    let question = questions[currentQuestion];
   
    document.getElementById('questiontext').innerHTML = question['question'];
    document.getElementById('answer_1').innerHTML = question['answer_1'];
    document.getElementById('answer_2').innerHTML = question['answer_2'];
    document.getElementById('answer_3').innerHTML = question['answer_3'];
    document.getElementById('answer_4').innerHTML = question['answer_4'];
}

function answer(selection){
    let question = questions[currentQuestion];
    console.log('Selected answer is', selection)
    let selectedQueststionNumber = selection.slice(-1);
    console.log('selectedQueststionNumber is', selectedQueststionNumber);
    console.log('Current question is', question['right_answer']);
    if (selectedQueststionNumber == question['right_answer']){
        console.log ('Richtige Antwort!')
    }else {
        console.log('Falsche Antwort')
    }
}