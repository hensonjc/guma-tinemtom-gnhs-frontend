export const cvc = [
    {
        "type": "radiogroup",
        "name": "CHDEV_A",
        "title": "Have you EVER been told by a doctor or other health professional that you had Coronary heart disease?",
        "description": "Coronary heart disease is a condition especially caused by atherosclerosis that reduces blood flow through the coronary arteries to the heart and typically results in chest pain or heart damage.",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't Know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
      },
    
      {
        "type": "radiogroup",
        "name": "ASPMEDEV",
        "title": "Has a doctor or other health professional EVER told you to take a low-dose aspirin each day to prevent or control heart disease?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "{CHDEV_A} == 1", // Original: {AGE} >= 40
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "ASPMEDAD",
        "title": "Are you NOW following this advice?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "{ASPMEDEV} == 1", // Condition based on the previous question (ASPMEDEV)
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "ASPMDMED",
        "title": "Did a doctor or other health professional advise you to stop taking a low-dose aspirin every day?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "{ASPMEDEV} == 1 and {ASPMEDAD} == 2", // Condition based on the previous questions (ASPMEDEV and ASPMEDAD)
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "ASPONOWN",
        "title": "On your own, are you now taking a low-dose aspirin each day to prevent or control heart disease?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "{ASPMEDEV} == 2 or {ASPMDMED} == 2", // Condition based on the previous questions (ASPMEDEV and ASPMDMED)
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "ANGEV_A",
        "title": "Have you EVER been told by a doctor or other health professional that you had Angina, also called angina pectoris?",
        "description": "Angina pectoris is a disease marked by brief, sudden attacks of chest pain or discomfort caused by deficient oxygenation of the heart muscles usually due to impaired blood flow to the heart.",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't Know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "MIEV_A",
        "title": "Have you EVER been told by a doctor or other health professional that you had a heart attack, also called myocardial infarction?",
        "description": "An acute episode of coronary heart disease marked by the death or damage of heart muscle due to insufficient blood supply to the heart usually as a result of a coronary artery being blocked.",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't Know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "HRTEV",
        "title": "Have you EVER been told by a doctor or other health professional that you had any kind of heart condition or heart disease (other than the ones I just asked about)?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't Know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "JAWP",
        "title": "Do you consider pain or discomfort in the jaw, neck, or back as a sign that someone may be having a heart attack?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "WEA",
        "title": "Do you consider feeling weak, lightheaded, or faint as symptoms that someone may be having a heart attack?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "CHE",
        "title": "Do you consider chest pain or discomfort as symptoms that someone may be having a heart attack?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "ARM",
        "title": "Do you consider pain or discomfort in the arms or shoulder as symptoms that someone may be having a heart attack?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "BRTH",
        "title": "Do you consider shortness of breath as symptoms that someone may be having a heart attack?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "AHADO",
        "title": "If you thought someone was having a heart attack, what is the BEST thing to do right away?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Advise them to drive to the hospital" },
          { "value": 2, "text": "Advise them to call their physician" },
          { "value": 3, "text": "Call 9-1-1 (or another emergency number)" },
          { "value": 4, "text": "Call spouse or family member" },
          { "value": 5, "text": "Other" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": true // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "STREV_A",
        "title": "Have you EVER been told by a doctor or other health professional that you had a stroke?",
        "description": "A stroke is a sudden impairment or loss of consciousness, sensation, and voluntary motion that is caused by rupture or obstruction of a blood vessel supplying the brain.",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't Know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "FACE",
        "title": "Do you consider the following as symptoms someone may be having a stroke? Sudden numbness or weakness of face, arm, or leg, especially on one side?",
        "description": "A stroke is a sudden impairment or loss of consciousness, sensation, and voluntary motion that is caused by rupture or obstruction of a blood vessel supplying the brain.",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "SPEAKING",
        "title": "Do you consider the following as symptoms someone may be having a stroke? Sudden confusion or trouble speaking?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "EYE",
        "title": "Do you consider the following as symptoms someone may be having a stroke? Sudden trouble seeing in one or both eyes?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, you might adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "WALKING",
        "title": "Do you consider the following as symptoms someone may be having a stroke? Sudden trouble walking, dizziness, or loss of balance?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "HEADACHE",
        "title": "Do you consider the following as symptoms someone may be having a stroke? Sudden severe headache with no known cause?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Yes" },
          { "value": 2, "text": "No" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, adjust this visibility condition
        "hasOther": false // Depending on your requirement, this can be added to allow an "Other" option
    },
    {
        "type": "radiogroup",
        "name": "ASTDO",
        "title": "If you thought someone was having a stroke, what is the BEST thing to do right away?",
        "isRequired": false,
        "choices": [
          { "value": 1, "text": "Advise them to drive to the hospital" },
          { "value": 2, "text": "Advise them to call their physician" },
          { "value": 3, "text": "Call 9-1-1 (or another emergency number)" },
          { "value": 4, "text": "Call spouse or family member" },
          { "value": 5, "text": "Other" },
          { "value": 7, "text": "Refused" },
          { "value": 9, "text": "Don't know" }
        ],
        "visibleIf": "true", // Depending on your survey logic, adjust this visibility condition
        "hasOther": true // Depending on your requirement, this can be added to allow an "Other" option
    }                 
]