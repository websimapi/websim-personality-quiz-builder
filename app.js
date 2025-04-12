import { createApp } from 'vue';
import { quizTemplates } from './templates.js';

createApp({
    data() {
        return {
            templates: quizTemplates,
            quiz: {
                title: '',
                description: '',
                theme: {
                    primaryColor: '#6a5acd',
                    secondaryColor: '#e6e3ff',
                    iconSet: ["😀", "🔥", "💡", "🎯", "💪"],
                    fontStyle: "default",
                    backgroundPattern: "none"
                },
                questions: [],
                results: [],
                sections: {
                    intro: {
                        headerStyle: "standard",
                        animation: "none",
                        showIcons: false
                    },
                    questions: {
                        style: "standard",
                        showProgressBar: false,
                        iconPosition: "none"
                    },
                    results: {
                        layout: "standard",
                        showBadges: false,
                        animation: "none"
                    }
                }
            },
            showPreview: false,
            previewMode: 'start',
            currentQuestionIndex: 0,
            userAnswers: [],
            previewResult: null,
            currentEmojiSet: ["😀", "🔥", "💡", "🎯", "💪"],
            availableEmojiSets: {
                emotions: ["😀", "😍", "🤔", "😎", "😢", "😡", "😊"],
                objects: ["💼", "📱", "💡", "🎯", "📊", "📝", "🔑"],
                nature: ["🌳", "🌊", "🌞", "🌈", "🌸", "🍃", "🌍"],
                symbols: ["❤️", "⭐", "✅", "🔥", "💯", "🚀", "🎖️"],
                activities: ["🏃", "🧘", "🎮", "🎨", "🍳", "📚", "🎭"]
            },
            availableThemes: [
                { name: "Classic", primaryColor: "#6a5acd", secondaryColor: "#e6e3ff", pattern: "none" },
                { name: "Ocean", primaryColor: "#0077be", secondaryColor: "#e0f7fa", pattern: "waves" },
                { name: "Forest", primaryColor: "#228b22", secondaryColor: "#e8f5e9", pattern: "leaves" },
                { name: "Sunset", primaryColor: "#ff7e00", secondaryColor: "#fff8e1", pattern: "gradient" },
                { name: "Minimal", primaryColor: "#212121", secondaryColor: "#f5f5f5", pattern: "dots" }
            ],
            showThemeEditor: false,
            showEmojiPicker: false,
            selectedQuestion: null,
            selectedAnswer: null,
            selectedResult: null
        };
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
                    theme: {
                        primaryColor: '#6a5acd',
                        secondaryColor: '#e6e3ff',
                        iconSet: ["😀", "🔥", "💡", "🎯", "💪"],
                        fontStyle: "default",
                        backgroundPattern: "none"
                    },
                    questions: [],
                    results: [],
                    sections: {
                        intro: {
                            headerStyle: "standard",
                            animation: "none",
                            showIcons: false
                        },
                        questions: {
                            style: "standard",
                            showProgressBar: false,
                            iconPosition: "none"
                        },
                        results: {
                            layout: "standard",
                            showBadges: false,
                            animation: "none"
                        }
                    }
                };
            }
        },
        
        addQuestion() {
            this.quiz.questions.push({
                text: '',
                icon: '',
                layout: 'standard',
                answers: [
                    { text: '', points: this.createEmptyPoints(), icon: '' },
                    { text: '', points: this.createEmptyPoints(), icon: '' }
                ]
            });
        },
        
        removeQuestion(index) {
            this.quiz.questions.splice(index, 1);
        },
        
        addAnswer(question) {
            question.answers.push({ text: '', points: this.createEmptyPoints(), icon: '' });
        },
        
        removeAnswer(question, index) {
            question.answers.splice(index, 1);
        },
        
        addResult() {
            this.quiz.results.push({
                title: '',
                description: '',
                icon: '',
                color: '',
                badges: []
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
        },
        
        startPreviewQuiz() {
            this.previewMode = 'question';
        },
        
        answerPreviewQuestion(answer) {
            this.userAnswers.push(answer);
            
            if (this.currentQuestionIndex < this.quiz.questions.length - 1) {
                this.currentQuestionIndex++;
            } else {
                this.calculateResult();
                this.previewMode = 'result';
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
            
            // Add default theme if missing
            if (!quiz.theme) {
                quiz.theme = {
                    primaryColor: '#6a5acd',
                    secondaryColor: '#e6e3ff',
                    iconSet: ["😀", "🔥", "💡", "🎯", "💪"],
                    fontStyle: "default",
                    backgroundPattern: "none"
                };
            }
            
            // Add default sections if missing
            if (!quiz.sections) {
                quiz.sections = {
                    intro: {
                        headerStyle: "standard",
                        animation: "none",
                        showIcons: false
                    },
                    questions: {
                        style: "standard",
                        showProgressBar: false,
                        iconPosition: "none"
                    },
                    results: {
                        layout: "standard",
                        showBadges: false,
                        animation: "none"
                    }
                };
            }
            
            return true;
        },
        
        applyTheme(theme) {
            this.quiz.theme.primaryColor = theme.primaryColor;
            this.quiz.theme.secondaryColor = theme.secondaryColor;
            this.quiz.theme.backgroundPattern = theme.pattern;
        },
        
        toggleThemeEditor() {
            this.showThemeEditor = !this.showThemeEditor;
            this.showEmojiPicker = false;
        },
        
        toggleEmojiPicker(questionIndex, answerIndex) {
            this.showEmojiPicker = !this.showEmojiPicker;
            this.showThemeEditor = false;
            
            if (answerIndex !== undefined) {
                this.selectedQuestion = questionIndex;
                this.selectedAnswer = answerIndex;
                this.selectedResult = null;
            } else if (questionIndex !== undefined) {
                this.selectedQuestion = questionIndex;
                this.selectedAnswer = null;
                this.selectedResult = null;
            } else {
                this.selectedResult = questionIndex;
                this.selectedQuestion = null;
                this.selectedAnswer = null;
            }
        },
        
        selectEmoji(emoji) {
            if (this.selectedAnswer !== null) {
                // Adding emoji to answer
                this.quiz.questions[this.selectedQuestion].answers[this.selectedAnswer].icon = emoji;
            } else if (this.selectedQuestion !== null) {
                // Adding emoji to question
                this.quiz.questions[this.selectedQuestion].icon = emoji;
            } else if (this.selectedResult !== null) {
                // Adding emoji to result
                this.quiz.results[this.selectedResult].icon = emoji;
            }
            this.showEmojiPicker = false;
        },
        
        selectEmojiSet(setName) {
            this.currentEmojiSet = this.availableEmojiSets[setName] || this.availableEmojiSets.emotions;
        },
        
        addBadgeToResult(resultIndex) {
            if (!this.quiz.results[resultIndex].badges) {
                this.quiz.results[resultIndex].badges = [];
            }
            this.quiz.results[resultIndex].badges.push('New Badge');
        },
        
        removeBadge(resultIndex, badgeIndex) {
            this.quiz.results[resultIndex].badges.splice(badgeIndex, 1);
        },
        
        updateQuestionLayout(questionIndex, layout) {
            this.quiz.questions[questionIndex].layout = layout;
        },
        
        updateSectionSettings(section, property, value) {
            this.quiz.sections[section][property] = value;
        },
    }
}).mount('#app');