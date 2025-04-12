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
    },
    {
        name: "What's Your Decision-Making Style?",
        quiz: {
            title: "What's Your Decision-Making Style?",
            description: "Discover how you approach decisions and problems. Understanding your decision-making style can help you make better choices and collaborate effectively with others.",
            questions: [
                {
                    text: "When making an important decision, you typically:",
                    answers: [
                        { text: "Follow your gut instinct", points: [3, 0, 1, 0] },
                        { text: "Gather all possible data first", points: [0, 3, 0, 1] },
                        { text: "Consider how it affects everyone involved", points: [1, 0, 3, 0] },
                        { text: "Follow established procedures and rules", points: [0, 1, 0, 3] }
                    ]
                },
                {
                    text: "Under pressure, you tend to:",
                    answers: [
                        { text: "Act quickly to resolve the situation", points: [3, 0, 0, 1] },
                        { text: "Step back and analyze what's happening", points: [0, 3, 1, 0] },
                        { text: "Check in with others before proceeding", points: [0, 1, 3, 0] },
                        { text: "Look for precedents and established solutions", points: [1, 0, 0, 3] }
                    ]
                },
                {
                    text: "You're most confident in decisions based on:",
                    answers: [
                        { text: "Personal experience and intuition", points: [3, 0, 1, 0] },
                        { text: "Thorough research and analysis", points: [0, 3, 0, 1] },
                        { text: "Discussion and group consensus", points: [1, 0, 3, 0] },
                        { text: "Proven methods and best practices", points: [0, 1, 0, 3] }
                    ]
                },
                {
                    text: "When a decision doesn't work out, you typically:",
                    answers: [
                        { text: "Quickly pivot to a new approach", points: [3, 1, 0, 0] },
                        { text: "Analyze what went wrong and why", points: [0, 3, 0, 1] },
                        { text: "Talk it through with those affected", points: [0, 0, 3, 1] },
                        { text: "Return to established guidelines", points: [1, 0, 0, 3] }
                    ]
                }
            ],
            results: [
                {
                    title: "Intuitive Decision-Maker",
                    description: "You trust your instincts and make decisions quickly. You excel in fast-paced environments where immediate action is needed. Your ability to synthesize past experiences into quick judgments is a strength, but sometimes you might benefit from more structured analysis, especially for complex problems."
                },
                {
                    title: "Analytical Decision-Maker",
                    description: "You value thorough research and logical analysis. You excel when solving complex problems that require careful consideration of multiple factors. While your methodical approach leads to well-reasoned decisions, in time-sensitive situations, you might need to get comfortable making choices with incomplete information."
                },
                {
                    title: "Collaborative Decision-Maker",
                    description: "You prioritize group input and consensus. You excel at building buy-in and considering diverse perspectives. Your inclusive approach creates strong implementation support, though sometimes you may need to make independent decisions when consensus isn't possible or quick action is required."
                },
                {
                    title: "Procedural Decision-Maker",
                    description: "You value consistency and proven methods. You excel in environments with clear rules and established best practices. Your structured approach reduces risk and ensures reliability, though occasionally you might benefit from more flexibility when facing novel situations that don't fit existing frameworks."
                }
            ]
        }
    },
    {
        name: "What's Your Creativity Type?",
        quiz: {
            title: "What's Your Creativity Type?",
            description: "Explore your unique creative style. Understanding how you naturally approach creative tasks can help you harness your specific innovative strengths.",
            questions: [
                {
                    text: "When starting a creative project, you prefer to:",
                    answers: [
                        { text: "Jump right in and see what happens", points: [3, 0, 0, 1] },
                        { text: "Research and gather inspiration first", points: [0, 0, 3, 2] },
                        { text: "Set specific goals and parameters", points: [1, 3, 0, 0] },
                        { text: "Discuss ideas with others", points: [2, 1, 1, 3] }
                    ]
                },
                {
                    text: "Your creative space is usually:",
                    answers: [
                        { text: "Chaotic but stimulating", points: [3, 0, 1, 1] },
                        { text: "Organized and structured", points: [0, 3, 1, 0] },
                        { text: "Filled with inspiration and resources", points: [1, 0, 3, 1] },
                        { text: "Wherever other creative people are", points: [1, 0, 0, 3] }
                    ]
                },
                {
                    text: "You're most creative when you're feeling:",
                    answers: [
                        { text: "Spontaneous and energetic", points: [3, 0, 1, 1] },
                        { text: "Focused and determined", points: [0, 3, 0, 0] },
                        { text: "Curious and contemplative", points: [1, 0, 3, 0] },
                        { text: "Connected and understood", points: [0, 0, 0, 3] }
                    ]
                },
                {
                    text: "When faced with a creative block, you usually:",
                    answers: [
                        { text: "Try something completely different", points: [3, 0, 1, 0] },
                        { text: "Break the task into smaller pieces", points: [0, 3, 0, 0] },
                        { text: "Seek new inspiration or information", points: [1, 0, 3, 1] },
                        { text: "Talk through ideas with someone else", points: [0, 1, 0, 3] }
                    ]
                },
                {
                    text: "Your best ideas typically come when you're:",
                    answers: [
                        { text: "In the middle of doing something unrelated", points: [3, 0, 1, 0] },
                        { text: "Focused on solving the specific problem", points: [0, 3, 0, 0] },
                        { text: "Exploring new environments or information", points: [1, 0, 3, 0] },
                        { text: "Bouncing ideas off other people", points: [0, 0, 0, 3] }
                    ]
                }
            ],
            results: [
                {
                    title: "Dynamic Creator",
                    description: "You thrive on spontaneity and energy. Your creative process is fluid and adaptable, often producing unexpected and original outcomes. You excel when you can experiment freely without too many constraints. To maximize your creativity, build in time for playful exploration and don't force yourself into rigid structures."
                },
                {
                    title: "Systematic Creator",
                    description: "You approach creativity with structure and focus. Your methodical process helps you refine ideas into polished, practical results. You excel when you have clear objectives and can develop systematic approaches to creative challenges. To maximize your creativity, embrace planning and organization while occasionally stepping outside established methods."
                },
                {
                    title: "Explorative Creator",
                    description: "You're fueled by curiosity and diverse inputs. Your creative process involves absorbing varied information and making unique connections. You excel when you have access to rich resources and time to explore possibilities. To maximize your creativity, expose yourself to new ideas and disciplines while setting some boundaries to help channel your explorations."
                },
                {
                    title: "Collaborative Creator",
                    description: "You flourish through connection and shared energy. Your creative process thrives on dialogue and feedback from others. You excel in group settings where ideas can be exchanged and built upon collectively. To maximize your creativity, seek out thought partners and communities while also developing comfort with periods of independent creation."
                }
            ]
        }
    },
    {
        name: "What's Your Financial Personality?",
        quiz: {
            title: "What's Your Financial Personality?",
            description: "Understand how you naturally approach money matters. Recognizing your financial tendencies can help you make better decisions and develop strategies that work with your personality.",
            questions: [
                {
                    text: "When you receive unexpected money, you typically:",
                    answers: [
                        { text: "Spend it on something fun or exciting", points: [3, 0, 0, 1] },
                        { text: "Save it for a future goal or emergency", points: [0, 3, 2, 0] },
                        { text: "Use it to pay down existing debts", points: [0, 2, 3, 0] },
                        { text: "Research investment options for it", points: [1, 0, 0, 3] }
                    ]
                },
                {
                    text: "Your approach to budgeting is best described as:",
                    answers: [
                        { text: "Flexible and spontaneous - life's unpredictable", points: [3, 0, 1, 0] },
                        { text: "Detailed and strict - I track every expense", points: [0, 3, 1, 1] },
                        { text: "Cautious and conservative - better safe than sorry", points: [0, 2, 3, 0] },
                        { text: "Strategic and growth-focused - looking for opportunities", points: [1, 0, 0, 3] }
                    ]
                },
                {
                    text: "When making a major purchase, you typically:",
                    answers: [
                        { text: "Go with what feels right in the moment", points: [3, 0, 0, 0] },
                        { text: "Research extensively and compare all options", points: [0, 3, 1, 2] },
                        { text: "Wait and consider if you really need it", points: [0, 1, 3, 0] },
                        { text: "Consider how it fits into your overall financial strategy", points: [0, 1, 0, 3] }
                    ]
                },
                {
                    text: "Regarding financial risk, you tend to:",
                    answers: [
                        { text: "Embrace it - high risk can mean high reward", points: [3, 0, 0, 2] },
                        { text: "Analyze it - calculate the exact odds", points: [0, 3, 0, 1] },
                        { text: "Avoid it - prefer security over potential gains", points: [0, 1, 3, 0] },
                        { text: "Balance it - diversify across risk levels", points: [1, 2, 0, 3] }
                    ]
                },
                {
                    text: "When it comes to financial planning, you:",
                    answers: [
                        { text: "Focus on enjoying life now rather than distant futures", points: [3, 0, 1, 0] },
                        { text: "Have detailed plans with specific timelines and amounts", points: [0, 3, 0, 1] },
                        { text: "Prioritize stability and emergency preparedness", points: [0, 1, 3, 0] },
                        { text: "Focus on building wealth and growing assets over time", points: [1, 1, 0, 3] }
                    ]
                }
            ],
            results: [
                {
                    title: "Experience Seeker",
                    description: "You value the emotional and experiential aspects of money. You're spontaneous and prioritize enjoying life in the present. Your willingness to spend on meaningful experiences enriches your life, though you might benefit from more structured planning for long-term security. Consider setting up automatic savings to balance present enjoyment with future needs."
                },
                {
                    title: "Meticulous Planner",
                    description: "You approach finances with precision and attention to detail. You track expenses carefully and research thoroughly before making decisions. Your methodical approach provides control and clarity, though sometimes you might miss opportunities by over-analyzing. Consider building some flexibility into your plans to adapt to changing circumstances and opportunities."
                },
                {
                    title: "Security Seeker",
                    description: "You prioritize financial stability and minimizing risk. You're cautious with spending and focus on building safety nets. Your prudent approach provides peace of mind, though sometimes excessive caution might limit growth. Consider allocating a small portion of your resources to slightly higher-risk opportunities with growth potential."
                },
                {
                    title: "Strategic Investor",
                    description: "You view money primarily as a tool for building wealth and creating opportunities. You think long-term and are comfortable with calculated risks. Your growth-oriented mindset builds financial momentum, though sometimes at the expense of present enjoyment. Consider budgeting specifically for experiences and purchases that bring immediate joy while pursuing your long-term strategy."
                }
            ]
        }
    },
    {
        name: "Which Vacation Destination Suits You?",
        quiz: {
            title: "Which Vacation Destination Suits You?",
            description: "Discover what type of getaway aligns with your travel preferences and personality. Finding your ideal vacation style can help you plan more satisfying and rejuvenating trips.",
            questions: [
                {
                    text: "Your ideal vacation day involves:",
                    answers: [
                        { text: "Exploring museums, historic sites, and local culture", points: [3, 0, 0, 1, 0] },
                        { text: "Hiking, swimming, or other outdoor adventures", points: [0, 3, 0, 0, 1] },
                        { text: "Relaxing on a beach or by a pool", points: [0, 0, 3, 0, 0] },
                        { text: "Trying local cuisine and visiting markets", points: [2, 0, 0, 3, 0] },
                        { text: "Meeting new people and experiencing nightlife", points: [1, 0, 0, 1, 3] }
                    ]
                },
                {
                    text: "When traveling, you prefer to:",
                    answers: [
                        { text: "Follow a well-researched itinerary of must-see sites", points: [3, 0, 0, 1, 0] },
                        { text: "Get off the beaten path and away from crowds", points: [1, 3, 1, 0, 0] },
                        { text: "Have minimal plans and maximum relaxation time", points: [0, 0, 3, 0, 0] },
                        { text: "Wander and discover local gems and authentic experiences", points: [1, 1, 0, 3, 1] },
                        { text: "Find the hottest spots and most exciting activities", points: [0, 1, 0, 0, 3] }
                    ]
                },
                {
                    text: "Your ideal accommodation would be:",
                    answers: [
                        { text: "A well-located hotel near major attractions", points: [3, 0, 1, 1, 2] },
                        { text: "A cabin, glamping site, or eco-lodge in nature", points: [0, 3, 0, 0, 0] },
                        { text: "A luxury resort with all amenities included", points: [1, 0, 3, 0, 1] },
                        { text: "A local guesthouse or unique Airbnb in a neighborhood", points: [1, 0, 0, 3, 0] },
                        { text: "Somewhere central with vibrant surroundings", points: [1, 0, 0, 1, 3] }
                    ]
                },
                {
                    text: "Which would you most likely bring back from vacation?",
                    answers: [
                        { text: "Photos of famous landmarks and historic sites", points: [3, 0, 0, 0, 0] },
                        { text: "Outdoor gear or natural souvenirs like shells", points: [0, 3, 0, 0, 0] },
                        { text: "A refreshed mind and relaxed body", points: [0, 0, 3, 0, 0] },
                        { text: "Local crafts, spices, or culinary items", points: [1, 0, 0, 3, 0] },
                        { text: "New friends' contact info and party memories", points: [0, 0, 0, 0, 3] }
                    ]
                },
                {
                    text: "Your biggest travel challenge is usually:",
                    answers: [
                        { text: "Fitting in all the sites and attractions", points: [3, 0, 0, 1, 0] },
                        { text: "Finding truly unspoiled natural areas", points: [0, 3, 0, 0, 0] },
                        { text: "Actually disconnecting from work and stress", points: [0, 0, 3, 0, 0] },
                        { text: "Discovering authentic local experiences", points: [1, 0, 0, 3, 0] },
                        { text: "Balancing sleep with all the fun activities", points: [0, 0, 0, 0, 3] }
                    ]
                }
            ],
            results: [
                {
                    title: "Cultural Explorer",
                    description: "You travel to broaden your horizons and immerse yourself in history, art, and different ways of life. Your ideal destinations include cities with rich heritage like Rome, Kyoto, or Istanbul. Look for trips with guided tours of historical sites, museum passes, and opportunities to learn about local traditions and crafts."
                },
                {
                    title: "Nature Enthusiast",
                    description: "You seek connection with the natural world and outdoor adventures. Your ideal destinations include places with spectacular landscapes like New Zealand, Costa Rica, or Norway. Look for trips with hiking trails, wildlife viewing, and opportunities to experience natural wonders, preferably away from large tourist crowds."
                },
                {
                    title: "Relaxation Seeker",
                    description: "You view vacations as true retreats from the demands of everyday life. Your ideal destinations include tranquil beaches like the Maldives, peaceful countryside retreats, or wellness resorts. Look for trips with minimal scheduling requirements and maximum comfort, where you can truly unwind without pressure."
                },
                {
                    title: "Authentic Foodie",
                    description: "You travel through your taste buds, seeking out local flavors and culinary traditions. Your ideal destinations include places with renowned food cultures like Thailand, Italy, or Mexico. Look for trips with cooking classes, food tours, local markets, and opportunities to dine where the locals eat rather than tourist restaurants."
                },
                {
                    title: "Social Butterfly",
                    description: "You travel for the energy of new places and connections with new people. Your ideal destinations include vibrant cities like Barcelona, Rio de Janeiro, or Bangkok. Look for trips with lively neighborhoods, communal accommodations like hostels if appropriate, and opportunities to join group activities or guided tours where you'll meet fellow travelers."
                }
            ]
        }
    }
];