# V2 → V3 Changes and traceability

## 1. Reference Materials

- V1 (Yazid): https://github.com/whoisyazzy/soen357-v1
- V2 (Magnus): https://github.com/MagnusBigras/soen357-v2

## 2. Design Analysis and Suggested Improvements

Based on the existing design and project requirements, AI assistance provided the following observations, recommendations, and technical guidance to consider during development.

| Area | AI observations and recommendations | Suggested verification |
|---|---|---|
| Recipe recommendations | Explain why recipes are recommended using pantry availability, expiry dates, missing ingredients, and allergens. | Compare explanations against recommendation logic. |
| Serving controls | Make serving adjustment controls more visible and use proportional ingredient calculations. | Verify 150 g becomes 225 g when increasing from two to three servings. |
| Grocery quantities | Provide explicit editing, increment/decrement, save, and validation controls. | Test changing 300 g to 350 g. |
| Navigation | Preserve V2's Back to Meals and tab-reset behaviour. | Perform a navigation walkthrough. |
| Meal confirmation | Preserve the Add / Not now confirmation to maintain user control. | Test both confirmation options. |
| Application logic | Preserve existing allergy, expiry, serving, and recommendation rules. Consider separating logic, data, and state into modules. | Perform functional and regression testing. |
| Visual improvements | Consider clearer pantry, Help, Profile, and shopping progress interfaces. | Review visual consistency and usability. |

## 3. Recommended Learning Resources

- [MDN – JavaScript Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules): Modular code organization.
- [MDN – Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API): Browser storage and state persistence.
- [MDN – CSS](https://developer.mozilla.org/en-US/docs/Web/CSS): Interface styling and responsive layouts.
- [Nielsen Norman Group – Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/): Understanding usability and interaction design.
- [W3C – Modal Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/): Accessible confirmation interfaces.
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/): Debugging and functional testing.

## 4. Participant Feedback Considerations

Questionnaire responses of the participant findings was used. Improvements suggested from these represent potential usability issues that require development.

## 5. Technical Limitations

- Application data is stored locally in the browser.
- No backend, authentication, commercial database, or AI inference service is included.

## 6. Role of AI Assistance

AI served as a supplementary learning resource by helping interpret requirements, understand existing functionality, identify potential usability issues, explore implementation approaches, and recommend relevant documentation and testing methods.