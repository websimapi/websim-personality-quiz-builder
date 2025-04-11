export const quizTemplates = [
    {
        name: "What Type of Leader Are You?",
        quiz: {
            title: "What Type of Leader Are You?",
            description: "Discover your natural leadership style with this quiz. Understanding your leadership tendencies can help you leverage your strengths and work on areas for growth.",
            questions: [
                {
                    text: "When making decisions, you tend to:",
                    answers: [
                        { text: "Gather everyone's input before deciding", points: [3, 1, 0, 1] },
                        { text: "Trust your gut and decide quickly", points: [0, 0, 3, 2] },
                        { text: "Analyze data and weigh all options carefully", points: [1, 3, 0, 0] },
                        { text: "Consider the impact on people first", points: [2, 0, 1, 3] }
                    ]
                },
                {
                    text: "In a crisis, you're most likely to:",
                    answers: [
                        { text: "Rally the team and collaborate on solutions", points: [3, 0, 1, 2] },
                        { text: "Take charge and give clear directions", points: [1, 1, 3, 0] },
                        { text: "Analyze the situation methodically", points: [0, 3, 1, 0] },
                        { text: "Focus on keeping everyone calm and supported", points: [2, 0, 0, 3] }
                    ]
                },
                {
                    text: "Your team would describe you as:",
                    answers: [
                        { text: "Inspirational and collaborative", points: [3, 0, 1, 2] },
                        { text: "Decisive and direct", points: [0, 1, 3, 0] },
                        { text: "Thoughtful and strategic", points: [1, 3, 0, 0] },
                        { text: "Supportive and empathetic", points: [2, 0, 0, 3] }
                    ]
                },
                {
                    text: "When implementing change, you focus most on:",
                    answers: [
                        { text: "Building consensus and enthusiasm", points: [3, 0, 1, 2] },
                        { text: "Setting clear goals and timelines", points: [1, 2, 3, 0] },
                        { text: "Creating detailed plans with contingencies", points: [0, 3, 1, 0] },
                        { text: "Ensuring everyone feels comfortable with the change", points: [2, 0, 0, 3] }
                    ]
                },
                {
                    text: "Your biggest strength as a leader is:",
                    answers: [
                        { text: "Inspiring others toward a shared vision", points: [3, 0, 2, 1] },
                        { text: "Getting results and driving progress", points: [1, 1, 3, 0] },
                        { text: "Finding innovative solutions to complex problems", points: [0, 3, 1, 0] },
                        { text: "Developing strong relationships and team cohesion", points: [2, 0, 0, 3] }
                    ]
                }
            ],
            results: [
                {
                    title: "Transformational Leader",
                    description: "You're a visionary who inspires and motivates others. You excel at creating a compelling vision and building enthusiasm for shared goals. Your ability to engage others and foster innovation makes you particularly effective during times of change. Focus area: Sometimes you may need to balance your big-picture thinking with attention to operational details."
                },
                {
                    title: "Strategic Leader",
                    description: "You're a thoughtful, analytical leader who excels at solving complex problems. You make decisions based on careful analysis and long-term thinking. Your strategic mindset helps organizations navigate complicated challenges. Focus area: You might benefit from communicating your vision more expressively to build emotional buy-in."
                },
                {
                    title: "Directive Leader",
                    description: "You're decisive and action-oriented, excelling in situations requiring clear direction. You set high standards and drive results. Your clarity and confidence provide security during uncertainty. Focus area: Consider soliciting more input from your team to build ownership and develop future leaders."
                },
                {
                    title: "Servant Leader",
                    description: "You prioritize supporting and developing others. Your empathy and relationship-building skills create strong team cohesion and loyalty. You excel at creating psychologically safe environments where people can do their best work. Focus area: Sometimes you might need to make tough decisions that not everyone agrees with."
                }
            ]
        }
    },
    {
        name: "What's Your Learning Style?",
        quiz: {
            title: "What's Your Learning Style?",
            description: "Discover how you best absorb and process information. Understanding your learning style can help you study more effectively and retain information better.",
            questions: [
                {
                    text: "When trying to learn something new, you prefer to:",
                    answers: [
                        { text: "Read books or articles about it", points: [3, 0, 1] },
                        { text: "Watch videos or demonstrations", points: [0, 3, 1] },
                        { text: "Try it out hands-on", points: [1, 1, 3] }
                    ]
                },
                {
                    text: "When giving directions, you tend to:",
                    answers: [
                        { text: "Write them down", points: [3, 0, 0] },
                        { text: "Explain verbally, maybe with visuals", points: [0, 3, 0] },
                        { text: "Show how it's done or walk through it together", points: [0, 1, 3] }
                    ]
                },
                {
                    text: "You remember people best by:",
                    answers: [
                        { text: "Their names and what they said", points: [3, 0, 0] },
                        { text: "Their faces and what they looked like", points: [0, 3, 0] },
                        { text: "The feeling you had when meeting them", points: [0, 1, 3] }
                    ]
                },
                {
                    text: "When solving problems, you often:",
                    answers: [
                        { text: "Make lists or talk through your thoughts", points: [3, 0, 1] },
                        { text: "Visualize solutions or use diagrams", points: [0, 3, 1] },
                        { text: "Use physical objects or move around", points: [0, 1, 3] }
                    ]
                },
                {
                    text: "In your free time, you enjoy:",
                    answers: [
                        { text: "Reading books or writing", points: [3, 0, 0] },
                        { text: "Watching movies or looking at art", points: [0, 3, 0] },
                        { text: "Playing sports or making things", points: [0, 0, 3] }
                    ]
                }
            ],
            results: [
                {
                    title: "Verbal/Linguistic Learner",
                    description: "You learn best through words - both written and spoken. You excel at reading, writing, and verbal explanations. To maximize your learning, take detailed notes, read texts, engage in discussions, and try teaching concepts to others. Consider using flashcards and mnemonic devices for memorization."
                },
                {
                    title: "Visual/Spatial Learner",
                    description: "You process information best through images, diagrams, and spatial understanding. To enhance your learning, use charts, mind maps, color-coding, and visual aids. Watch demonstrations when possible and translate verbal information into charts or drawings. Sitting where you can see presentations clearly will help in classroom settings."
                },
                {
                    title: "Kinesthetic/Tactile Learner",
                    description: "You learn best by doing and physically engaging with material. Hands-on activities, movement, and practical applications help you retain information. Try standing or walking while studying, use physical objects to represent concepts, take frequent breaks, and look for ways to experiment with the material you're learning."
                }
            ]
        }
    },
    {
        name: "What's Your Communication Style?",
        quiz: {
            title: "What's Your Communication Style?",
            description: "Understanding how you naturally communicate can help you connect better with others and adapt your style when needed.",
            questions: [
                {
                    text: "In conversations, you tend to:",
                    answers: [
                        { text: "Get straight to the point", points: [3, 0, 0, 1] },
                        { text: "Share stories and personal experiences", points: [0, 3, 1, 0] },
                        { text: "Ask questions and listen carefully", points: [0, 1, 3, 0] },
                        { text: "Focus on accuracy and details", points: [1, 0, 0, 3] }
                    ]
                },
                {
                    text: "When there's a disagreement, you typically:",
                    answers: [
                        { text: "Address it directly and quickly", points: [3, 0, 0, 1] },
                        { text: "Try to keep things positive and harmonious", points: [0, 3, 1, 0] },
                        { text: "Listen to understand different perspectives", points: [0, 1, 3, 0] },
                        { text: "Analyze the facts objectively", points: [1, 0, 0, 3] }
                    ]
                },
                {
                    text: "In emails and messages, you tend to be:",
                    answers: [
                        { text: "Brief and to-the-point", points: [3, 0, 0, 1] },
                        { text: "Warm and expressive", points: [0, 3, 1, 0] },
                        { text: "Thoughtful and considerate", points: [0, 1, 3, 0] },
                        { text: "Structured and precise", points: [1, 0, 0, 3] }
                    ]
                },
                {
                    text: "You're most frustrated when others:",
                    answers: [
                        { text: "Take too long to get to the point", points: [3, 0, 0, 1] },
                        { text: "Seem cold or disinterested", points: [0, 3, 1, 0] },
                        { text: "Interrupt or don't listen", points: [0, 1, 3, 0] },
                        { text: "Are disorganized or make errors", points: [1, 0, 0, 3] }
                    ]
                },
                {
                    text: "In meetings, you're most likely to:",
                    answers: [
                        { text: "Push for decisions and action steps", points: [3, 0, 0, 1] },
                        { text: "Keep energy high and people engaged", points: [0, 3, 1, 0] },
                        { text: "Ensure everyone has a chance to speak", points: [0, 1, 3, 0] },
                        { text: "Focus on logic and thorough analysis", points: [1, 0, 0, 3] }
                    ]
                }
            ],
            results: [
                {
                    title: "Direct Communicator",
                    description: "You value efficiency and getting to the point quickly. Your straightforward approach helps drive action and results. Others appreciate your clarity, though some might find your style too blunt. To connect better with different communication styles, you might sometimes add more context and show more patience with discussions that take longer than you'd prefer."
                },
                {
                    title: "Expressive Communicator",
                    description: "You're enthusiastic and relationship-focused in your communication. You use stories, humor, and emotional expression to connect with others. While many appreciate your warmth and engagement, some might find you too talkative or informal. When communicating with more reserved styles, you might try to tone down your expressiveness and focus more on specific details."
                },
                {
                    title: "Supportive Communicator",
                    description: "You're a patient listener who values harmony and thoughtful exchanges. You ask questions and make sure everyone feels heard. While many appreciate your considerate approach, some might wish you were more assertive or decisive. When results are needed quickly, try to be more comfortable expressing your views directly and moving to conclusions."
                },
                {
                    title: "Analytical Communicator",
                    description: "You focus on logic, accuracy, and detailed information. Your methodical approach ensures thoroughness and precision. While many value your systematic thinking, some might find you too focused on details or impersonal. When connecting with more relationship-oriented communicators, try incorporating some personal warmth and being open to discussions that aren't strictly fact-based."
                }
            ]
        }
    }
];

