// export const gout = [
//     {
//         type: "radiogroup",
//         name: "GOUTPRESCRIBE_A",
//         title: "Have you been prescribed medication to treat your gout?",
//         isRequired: false,
//         colCount: 1,
//         choices: [
//             {
//                 value: 1,
//                 text: "Yes"
//             },
//             {
//                 value: 2,
//                 text: "No"
//             },
//             {
//                 value: 7,
//                 text: "Refused"
//             },
//             {
//                 value: 9,
//                 text: "Don't Know"
//             }
//         ],
//         hasOther: false,
//         otherText: "Other (Please specify)",
//         requiredErrorText: "Please select an option.",
//         visibleIf: "true", // Assuming 'AGE_A' represents age variable
//         // Skip logic can be implemented here if needed.
//     },
//     {
//         type: "radiogroup",
//         name: "GOUTMED_A",
//         title: "How often do you take your medication for gout?",
//         isRequired: false,
//         colCount: 1,
//         choices: [
//             {
//                 value: 1,
//                 text: "Daily"
//             },
//             {
//                 value: 2,
//                 text: "Weekly"
//             },
//             {
//                 value: 3,
//                 text: "Monthly"
//             },
//             {
//                 value: 4,
//                 text: "A few times a year"
//             },
//             {
//                 value: 5,
//                 text: "Never"
//             },
//             {
//                 value: 7,
//                 text: "Refused"
//             },
//             {
//                 value: 9,
//                 text: "Don't Know"
//             }
//         ],
//         hasOther: false,
//         otherText: "Other (Please specify)",
//         requiredErrorText: "Please select an option.",
//         visibleIf: "{GOUTPRESCRIBE_A} == 1 || {GOUTPRESCRIBE_A} == 2", // Assuming 'AGE_A' represents age variable
//         // Skip logic can be implemented here if needed.
//     },
//     {
//         type: "text",
//         name: "GOUTTYPEMED_A",
//         title: "What type of medication?",
//         inputType: "text",
//         placeHolder: "Enter name of medication. 97 for Refused and 99 for Other.",
//         isRequired: false,
//         validators: [
//             {
//                 type: "text"
//             }
//         ],
//         visibleIf: "{GOUTPRESCRIBE_A} == 1 || {GOUTPRESCRIBE_A} == 2"
//     },
//     {
//         type: "radiogroup",
//         name: "GOUTFAM_A",
//         title: "Does anyone in your immediate family have gout?",
//         isRequired: false,
//         colCount: 1,
//         choices: [
//             {
//                 value: 1,
//                 text: "Yes"
//             },
//             {
//                 value: 2,
//                 text: "No"
//             },
//             {
//                 value: 7,
//                 text: "Refused"
//             },
//             {
//                 value: 9,
//                 text: "Don't Know"
//             }
//         ],
//         hasOther: false,
//         otherText: "Other (Please specify)",
//         requiredErrorText: "Please select an option.",
//         visibleIf: "true", // Assuming 'AGE_A' represents age variable
//         // Skip logic can be implemented here if needed.
//     },
//     {
//         type: "text",
//         inputType: "number",
//         name: "GOUTCOUNT_A",
//         title: "How many people in your immediate family have been diagnosed with gout?",
//         isRequired: false,
//         placeHolder: "Enter a number between 0 and 30",
//         requiredErrorText: "Please enter a valid number.",
//         validators: [
//             {
//                 type: "numeric",
//                 minValue: 0,
//                 maxValue: 30,
//                 text: "Please enter a number between 0 and 30."
//             }
//         ],
//         visibleIf: "{GOUTFAM_A} == 1", // Assuming 'GOUTFAM_A' represents the response to the previous question
//         // Skip logic can be implemented here if needed.
//     }
// ]