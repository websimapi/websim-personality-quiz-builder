import { createApp } from 'vue';
import { quizTemplates } from './templates.js';

createApp({
    data() {
        return {
            templates: quizTemplates,
            quiz: {
                title: '',
                description: '',
                questions: [],
                results: []
            },
            aiModels: [],
            showPreview: false,
            previewMode: 'start',
            currentQuestionIndex: 0,
            userAnswers: [],
            previewResult: null,
            currentAiModel: null,
            aiThought: '',
            aiReaction: '',
            selectedAnswer: null,
            showAiModelEditor: false,
            editingAiModel: {
                name: '',
                description: '',
                prompt: ''
            },
            editingModelIndex: -1,
            editingExistingModel: false
        };
    },
    mounted() {
        // Load AI models from local storage if available
        const savedModels = localStorage.getItem('aiModels');
        if (savedModels) {
            try {
                this.aiModels = JSON.parse(savedModels);
            } catch (e) {
                console.error("Error loading AI models from storage:", e);
            }
        }
    },
    methods: {
        loadTemplate(template) {
            if (this.quiz.questions.length > 0 || this.quiz.results.length > 0) {
                if (!confirm('Loading a template will replace your current quiz. Continue?')) {
                    return;
                }
            }
            
            this.quiz = JSON.parse(JSON.stringify(template.quiz));
        },
        
        resetQuiz() {
            if (confirm('Are you sure you want to reset this quiz? All your work will be lost.')) {
                this.quiz = {
                    title: '',
                    description: '',
                    questions: [],
                    results: []
                };
            }
        },
        
        addQuestion() {
            this.quiz.questions.push({
                text: '',
                answers: [
                    { text: '', points: this.createEmptyPoints() },
                    { text: '', points: this.createEmptyPoints() }
                ]
            });
        },
        
        removeQuestion(index) {
            this.quiz.questions.splice(index, 1);
        },
        
        addAnswer(question) {
            question.answers.push({ text: '', points: this.createEmptyPoints() });
        },
        
        removeAnswer(question, index) {
            question.answers.splice(index, 1);
        },
        
        addResult() {
            this.quiz.results.push({
                title: '',
                description: ''
            });
            
            // Update all existing answers to have a point value for this new result
            this.quiz.questions.forEach(question => {
                question.answers.forEach(answer => {
                    answer.points.push(0);
                });
            });
        },
        
        removeResult(index) {
            if (confirm('Removing this result will also remove its point allocations. Continue?')) {
                this.quiz.results.splice(index, 1);
                
                // Remove the point allocation for this result from all answers
                this.quiz.questions.forEach(question => {
                    question.answers.forEach(answer => {
                        answer.points.splice(index, 1);
                    });
                });
            }
        },
        
        createEmptyPoints() {
            return Array(this.quiz.results.length).fill(0);
        },
        
        previewQuiz() {
            if (!this.validateQuiz()) {
                return;
            }
            
            this.showPreview = true;
            this.resetPreview();
        },
        
        validateQuiz() {
            if (!this.quiz.title) {
                alert('Your quiz needs a title!');
                return false;
            }
            
            if (this.quiz.questions.length === 0) {
                alert('Your quiz needs at least one question!');
                return false;
            }
            
            if (this.quiz.results.length === 0) {
                alert('Your quiz needs at least one result!');
                return false;
            }
            
            for (const question of this.quiz.questions) {
                if (!question.text.trim()) {
                    alert('All questions need text!');
                    return false;
                }
                
                if (question.answers.length < 2) {
                    alert('Each question needs at least two answers!');
                    return false;
                }
                
                for (const answer of question.answers) {
                    if (!answer.text.trim()) {
                        alert('All answers need text!');
                        return false;
                    }
                }
            }
            
            for (const result of this.quiz.results) {
                if (!result.title.trim()) {
                    alert('All results need a title!');
                    return false;
                }
                
                if (!result.description.trim()) {
                    alert('All results need a description!');
                    return false;
                }
            }
            
            return true;
        },
        
        resetPreview() {
            this.previewMode = 'start';
            this.currentQuestionIndex = 0;
            this.userAnswers = [];
            this.previewResult = null;
            this.currentAiModel = null;
            this.aiThought = '';
            this.aiReaction = '';
            this.selectedAnswer = null;
        },
        
        selectAiModel(model) {
            if (this.aiModels.length === 0) {
                alert('Please create an AI model first!');
                return;
            }
            
            this.currentAiModel = model;
            this.previewMode = 'in-progress';
            
            // Start the quiz by asking the first question
            this.currentQuestionIndex = 0;
            this.userAnswers = [];
            this.askCurrentQuestion();
        },
        
        async askCurrentQuestion() {
            const question = this.quiz.questions[this.currentQuestionIndex];
            this.selectedAnswer = null;
            this.aiThought = 'Thinking...';
            this.previewMode = 'question';
            
            try {
                // Ask the AI to think about the question
                const completion = await websim.chat.completions.create({
                    messages: [
                        {
                            role: "system",
                            content: `${this.currentAiModel.prompt}\n\nYou are taking a personality quiz. Think about how you would answer based on your character/personality.`
                        },
                        {
                            role: "user",
                            content: `Question: ${question.text}\n\nOptions:\n${question.answers.map((a, i) => `${i+1}. ${a.text}`).join('\n')}\n\nFirst, explain your thinking process about this question. How would you approach answering it given your personality?`
                        }
                    ]
                });
                
                this.aiThought = completion.content;
                
                // Now ask the AI to select an answer
                const selectionCompletion = await websim.chat.completions.create({
                    messages: [
                        {
                            role: "system",
                            content: `${this.currentAiModel.prompt}\n\nYou are taking a personality quiz. Choose one option only that best fits your character.`
                        },
                        {
                            role: "user",
                            content: `Question: ${question.text}\n\nOptions:\n${question.answers.map((a, i) => `${i+1}. ${a.text}`).join('\n')}\n\nConsider your character and select the MOST appropriate option. Respond ONLY with the option number (1, 2, 3, etc).`
                        }
                    ]
                });
                
                // Parse the response to get the answer number
                const answerNumber = parseInt(selectionCompletion.content.trim().match(/\d+/)[0]);
                if (answerNumber > 0 && answerNumber <= question.answers.length) {
                    this.selectedAnswer = question.answers[answerNumber - 1];
                    this.userAnswers.push(this.selectedAnswer);
                } else {
                    // Fallback if the AI doesn't return a valid number
                    this.selectedAnswer = question.answers[0];
                    this.userAnswers.push(this.selectedAnswer);
                }
            } catch (error) {
                console.error("Error getting AI response:", error);
                this.aiThought = "I'm having trouble thinking about this question...";
                // Select a random answer as fallback
                this.selectedAnswer = question.answers[0];
                this.userAnswers.push(this.selectedAnswer);
            }
        },
        
        proceedToNextQuestion() {
            if (this.currentQuestionIndex < this.quiz.questions.length - 1) {
                this.currentQuestionIndex++;
                this.askCurrentQuestion();
            } else {
                this.calculateResult();
                this.getAiReaction();
            }
        },
        
        calculateResult() {
            // Calculate the total points for each result type
            const resultPoints = Array(this.quiz.results.length).fill(0);
            
            this.userAnswers.forEach(answer => {
                answer.points.forEach((points, index) => {
                    resultPoints[index] += points;
                });
            });
            
            // Find the result with the highest points
            let maxPoints = -1;
            let maxIndex = 0;
            
            resultPoints.forEach((points, index) => {
                if (points > maxPoints) {
                    maxPoints = points;
                    maxIndex = index;
                }
            });
            
            this.previewResult = this.quiz.results[maxIndex];
        },
        
        async getAiReaction() {
            this.aiReaction = "Thinking about my result...";
            
            try {
                const completion = await websim.chat.completions.create({
                    messages: [
                        {
                            role: "system",
                            content: `${this.currentAiModel.prompt}\n\nYou've just taken a personality quiz and received a result. React to this result based on your character/personality.`
                        },
                        {
                            role: "user",
                            content: `You took a "${this.quiz.title}" quiz and your result is:\n\n"${this.previewResult.title}": ${this.previewResult.description}\n\nHow do you feel about this result? Does it seem accurate for your character? Give your reaction in 2-3 sentences.`
                        }
                    ]
                });
                
                this.aiReaction = completion.content;
            } catch (error) {
                console.error("Error getting AI reaction:", error);
                this.aiReaction = "I'm not sure how I feel about this result...";
            }
            
            this.previewMode = 'result';
        },
        
        exportQuiz() {
            if (!this.validateQuiz()) {
                return;
            }
            
            const quizData = JSON.stringify(this.quiz, null, 2);
            const blob = new Blob([quizData], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = `${this.quiz.title.replace(/\s+/g, '-').toLowerCase()}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        },
        
        triggerImport() {
            document.getElementById('quiz-import').click();
        },
        
        importQuiz(event) {
            const file = event.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importedQuiz = JSON.parse(e.target.result);
                    
                    // Validate the imported quiz structure
                    if (!this.validateImportedQuiz(importedQuiz)) {
                        alert('Invalid quiz format. Please check your file.');
                        return;
                    }
                    
                    if (this.quiz.questions.length > 0 || this.quiz.results.length > 0) {
                        if (!confirm('Importing a quiz will replace your current quiz. Continue?')) {
                            return;
                        }
                    }
                    
                    this.quiz = importedQuiz;
                    alert('Quiz imported successfully!');
                } catch (error) {
                    alert('Error importing quiz. Please check your file format.');
                }
                
                // Reset the file input
                event.target.value = '';
            };
            reader.readAsText(file);
        },
        
        validateImportedQuiz(quiz) {
            // Check required top-level properties
            if (!quiz.title || !quiz.description || !Array.isArray(quiz.questions) || !Array.isArray(quiz.results)) {
                return false;
            }
            
            // Validate questions
            for (const question of quiz.questions) {
                if (!question.text || !Array.isArray(question.answers)) {
                    return false;
                }
                
                // Validate answers
                for (const answer of question.answers) {
                    if (!answer.text || !Array.isArray(answer.points) || 
                        answer.points.length !== quiz.results.length) {
                        return false;
                    }
                }
            }
            
            // Validate results
            for (const result of quiz.results) {
                if (!result.title || !result.description) {
                    return false;
                }
            }
            
            return true;
        },
        
        // AI Model Management Methods
        addAiModel() {
            this.editingAiModel = {
                name: '',
                description: '',
                prompt: ''
            };
            this.editingModelIndex = -1;
            this.editingExistingModel = false;
            this.showAiModelEditor = true;
        },
        
        editAiModel(index) {
            this.editingAiModel = JSON.parse(JSON.stringify(this.aiModels[index]));
            this.editingModelIndex = index;
            this.editingExistingModel = true;
            this.showAiModelEditor = true;
        },
        
        saveAiModel() {
            // Validate the model data
            if (!this.editingAiModel.name || !this.editingAiModel.prompt) {
                alert('Please provide both a name and personality prompt for your AI model.');
                return;
            }
            
            if (this.editingExistingModel) {
                // Update existing model
                this.aiModels.splice(this.editingModelIndex, 1, this.editingAiModel);
            } else {
                // Add new model
                this.aiModels.push(this.editingAiModel);
            }
            
            // Save to localStorage
            localStorage.setItem('aiModels', JSON.stringify(this.aiModels));
            
            // Close the editor
            this.showAiModelEditor = false;
        },
        
        cancelAiModelEdit() {
            this.showAiModelEditor = false;
        }
    }
}).mount('#app');