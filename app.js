import { createApp } from 'vue';
import { quizTemplates } from './templates.js';
import { AudioUtils } from './audioUtils.js';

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
            showPreview: false,
            previewMode: 'start',
            currentQuestionIndex: 0,
            userAnswers: [],
            previewResult: null,
            resultImage: null,
            isGeneratingImage: false,
            AudioUtils: AudioUtils,
            
            // Gallery related data
            room: null,
            showGallery: false,
            galleryQuizzes: [],
            filteredQuizzes: [],
            loading: false,
            searchQuery: '',
            activeTab: 'all',
            currentUsername: '',
            
            // Shared quiz playing
            showSharedQuiz: false,
            sharedQuiz: null,
            sharedQuizMode: 'start',
            sharedQuizResult: null
        };
    },
    async mounted() {
        // Initialize audio context with a silent sound on first user interaction
        document.addEventListener('click', () => {
            AudioUtils.init();
        }, { once: true });
        
        // Initialize WebsimSocket for database connection
        this.room = new WebsimSocket();
        
        // Set up subscription to quiz collection
        this.room.collection('quiz').subscribe(quizzes => {
            this.galleryQuizzes = quizzes;
            this.applyGalleryFilters();
        });
        
        // Get current username
        try {
            const creator = await window.websim.getCreatedBy();
            this.currentUsername = creator.username;
        } catch (error) {
            console.error('Error getting username:', error);
            this.currentUsername = 'Anonymous';
        }
        
        // Check if there's a quiz ID in the URL to load a shared quiz directly
        this.checkForSharedQuizInUrl();
    },
    methods: {
        loadTemplate(template) {
            if (this.quiz.questions.length > 0 || this.quiz.results.length > 0) {
                if (!confirm('Loading a template will replace your current quiz. Continue?')) {
                    return;
                }
            }
            
            this.quiz = JSON.parse(JSON.stringify(template.quiz));
            AudioUtils.playClickSound();
        },
        
        resetQuiz() {
            if (confirm('Are you sure you want to reset this quiz? All your work will be lost.')) {
                this.quiz = {
                    title: '',
                    description: '',
                    questions: [],
                    results: []
                };
                AudioUtils.playRemoveSound();
            } else {
                AudioUtils.playClickSound();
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
            AudioUtils.playAddSound();
        },
        
        removeQuestion(index) {
            this.quiz.questions.splice(index, 1);
            AudioUtils.playRemoveSound();
        },
        
        addAnswer(question) {
            question.answers.push({ text: '', points: this.createEmptyPoints() });
            AudioUtils.playAddSound();
        },
        
        removeAnswer(question, index) {
            question.answers.splice(index, 1);
            AudioUtils.playRemoveSound();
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
            
            AudioUtils.playAddSound();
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
                
                AudioUtils.playRemoveSound();
            } else {
                AudioUtils.playClickSound();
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
            AudioUtils.playClickSound();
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
            this.resultImage = null;
        },
        
        startPreviewQuiz() {
            this.previewMode = 'question';
            AudioUtils.playClickSound();
        },
        
        answerPreviewQuestion(answer) {
            this.userAnswers.push(answer);
            AudioUtils.playAnswerSound();
            
            if (this.currentQuestionIndex < this.quiz.questions.length - 1) {
                this.currentQuestionIndex++;
            } else {
                this.calculateResult();
                this.previewMode = 'result';
                setTimeout(() => AudioUtils.playSuccessSound(), 300);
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
            
            // Generate image for the result
            this.generateResultImage();
        },
        
        async generateResultImage() {
            this.isGeneratingImage = true;
            this.resultImage = null;
            
            try {
                // Create a prompt based on the result title and description
                const resultTitle = this.previewResult ? this.previewResult.title : this.sharedQuizResult.title;
                const resultType = this.sharedQuiz ? 
                    this.sharedQuiz.quizData.title.replace("What's Your ", "").replace("What Type of ", "").replace("Which ", "") : 
                    this.quiz.title.replace("What's Your ", "").replace("What Type of ", "").replace("Which ", "");
                
                // Create a detailed prompt that will generate a relevant image
                const prompt = `A professional, colorful illustration representing a ${resultTitle} ${resultType}. 
                                The image should visually represent the key traits: ${(this.previewResult ? this.previewResult.description : this.sharedQuizResult.description).substring(0, 100)}. 
                                Clean, modern style, suitable for a personality quiz result.`;
                
                // Use the LLM to generate an image
                const result = await websim.imageGen({
                    prompt: prompt,
                    aspect_ratio: "4:3"
                });
                
                // Set the image URL
                this.resultImage = result.url;
            } catch (error) {
                console.error('Failed to generate image:', error);
                // Provide a fallback message if image generation fails
                this.resultImage = null;
            } finally {
                this.isGeneratingImage = false;
            }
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
            
            AudioUtils.playClickSound();
        },
        
        triggerImport() {
            document.getElementById('quiz-import').click();
            AudioUtils.playClickSound();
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
                        AudioUtils.playRemoveSound();
                        return;
                    }
                    
                    if (this.quiz.questions.length > 0 || this.quiz.results.length > 0) {
                        if (!confirm('Importing a quiz will replace your current quiz. Continue?')) {
                            AudioUtils.playClickSound();
                            return;
                        }
                    }
                    
                    this.quiz = importedQuiz;
                    alert('Quiz imported successfully!');
                    AudioUtils.playSuccessSound();
                } catch (error) {
                    alert('Error importing quiz. Please check your file format.');
                    AudioUtils.playRemoveSound();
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
        
        async openGallery() {
            this.showGallery = true;
            this.activeTab = 'all';
            this.searchQuery = '';
            AudioUtils.playClickSound();
            
            // Loading state is managed by the subscription now,
            // but we'll still show loading indicator briefly
            this.loading = true;
            setTimeout(() => {
                this.loading = false;
            }, 500);
        },
        
        async loadGalleryQuizzes() {
            this.loading = true;
            
            try {
                // The subscription will automatically keep galleryQuizzes updated,
                // but we can force a refresh here
                const quizzes = await this.room.collection('quiz').getList();
                this.galleryQuizzes = quizzes;
                this.applyGalleryFilters();
            } catch (error) {
                console.error('Error loading gallery quizzes:', error);
                alert('Failed to load quizzes. Please try again later.');
            } finally {
                this.loading = false;
            }
        },
        
        applyGalleryFilters() {
            let filtered = [...this.galleryQuizzes];
            
            // Filter by tab
            if (this.activeTab === 'mine') {
                filtered = filtered.filter(quiz => quiz.username === this.currentUsername);
            }
            
            // Filter by search query
            if (this.searchQuery.trim()) {
                const query = this.searchQuery.toLowerCase();
                filtered = filtered.filter(quiz => {
                    // Add safety checks to handle potentially malformed data
                    if (!quiz.quizData) return false;
                    
                    const title = quiz.quizData.title || '';
                    const description = quiz.quizData.description || '';
                    
                    return title.toLowerCase().includes(query) || 
                           description.toLowerCase().includes(query);
                });
            }
            
            // Sort by newest first (they're already sorted, but just to be explicit)
            filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            
            this.filteredQuizzes = filtered;
        },
        
        searchQuizzes() {
            AudioUtils.playClickSound();
            this.applyGalleryFilters();
        },
        
        async publishQuiz() {
            if (!this.validateQuiz()) {
                return;
            }
            
            try {
                // Deep clone the quiz to avoid reactivity issues
                const quizToPublish = JSON.parse(JSON.stringify(this.quiz));
                
                // Find if this user already has a quiz with this title
                const existingQuiz = this.galleryQuizzes.find(q => 
                    q.username === this.currentUsername && 
                    q.quizData && q.quizData.title === quizToPublish.title
                );
                
                if (existingQuiz) {
                    if (confirm(`You already have a quiz titled "${quizToPublish.title}". Would you like to update it?`)) {
                        await this.room.collection('quiz').update(existingQuiz.id, {
                            quizData: quizToPublish,
                            lastUpdated: new Date().toISOString()
                        });
                        alert('Quiz updated successfully!');
                    } else {
                        return;
                    }
                } else {
                    // Create a new quiz record
                    await this.room.collection('quiz').create({
                        quizData: quizToPublish,
                        lastUpdated: new Date().toISOString()
                    });
                    alert('Quiz published successfully!');
                }
                
                AudioUtils.playSuccessSound();
                
                // Open the gallery to see the published quiz
                await this.openGallery();
            } catch (error) {
                console.error('Error publishing quiz:', error);
                alert('Failed to publish quiz. Please try again.');
                AudioUtils.playRemoveSound();
            }
        },
        
        async deleteFromGallery(quiz) {
            if (confirm(`Are you sure you want to delete "${quiz.quizData.title}" from the gallery?`)) {
                try {
                    await this.room.collection('quiz').delete(quiz.id);
                    await this.loadGalleryQuizzes();
                    AudioUtils.playRemoveSound();
                    alert('Quiz deleted successfully!');
                } catch (error) {
                    console.error('Error deleting quiz:', error);
                    alert('Failed to delete quiz. Please try again.');
                }
            }
        },
        
        loadFromGallery(galleryQuiz) {
            if (this.quiz.questions.length > 0 || this.quiz.results.length > 0) {
                if (!confirm('Loading this quiz will replace your current work. Continue?')) {
                    return;
                }
            }
            
            this.quiz = JSON.parse(JSON.stringify(galleryQuiz.quizData));
            this.showGallery = false;
            AudioUtils.playClickSound();
            alert('Quiz loaded successfully!');
        },
        
        playGalleryQuiz(galleryQuiz) {
            if (!galleryQuiz || !galleryQuiz.quizData) {
                alert('This quiz appears to be invalid. Please try another one.');
                return;
            }
            
            this.sharedQuiz = galleryQuiz;
            this.resetSharedQuiz();
            this.showGallery = false;
            this.showSharedQuiz = true;
            AudioUtils.playClickSound();
            
            // Create a shareable URL for this quiz
            this.updateUrlWithQuizId(galleryQuiz.id);
        },
        
        updateUrlWithQuizId(quizId) {
            // Update URL without refreshing the page
            const url = new URL(window.location);
            url.searchParams.set('quizId', quizId);
            window.history.pushState({}, '', url);
        },
        
        async checkForSharedQuizInUrl() {
            const urlParams = new URLSearchParams(window.location.search);
            const quizId = urlParams.get('quizId');
            
            if (quizId) {
                this.loading = true;
                try {
                    // Try to fetch the specific quiz directly instead of filtering the list
                    const quizzes = await this.room.collection('quiz').filter({ id: quizId }).getList();
                    const sharedQuiz = quizzes[0]; // Should be only one result with this ID
                    
                    if (sharedQuiz && sharedQuiz.quizData) {
                        this.playGalleryQuiz(sharedQuiz);
                    } else {
                        alert('The shared quiz could not be found or is invalid.');
                    }
                } catch (error) {
                    console.error('Error loading shared quiz:', error);
                    alert('Failed to load the shared quiz. Please try again later.');
                } finally {
                    this.loading = false;
                }
            }
        },
        
        resetSharedQuiz() {
            this.sharedQuizMode = 'start';
            this.currentQuestionIndex = 0;
            this.userAnswers = [];
            this.sharedQuizResult = null;
            this.resultImage = null;
        },
        
        startSharedQuiz() {
            this.sharedQuizMode = 'question';
            AudioUtils.playClickSound();
        },
        
        answerSharedQuestion(answer) {
            this.userAnswers.push(answer);
            AudioUtils.playAnswerSound();
            
            if (this.currentQuestionIndex < this.sharedQuiz.quizData.questions.length - 1) {
                this.currentQuestionIndex++;
            } else {
                this.calculateSharedResult();
                this.sharedQuizMode = 'result';
                setTimeout(() => AudioUtils.playSuccessSound(), 300);
            }
        },
        
        calculateSharedResult() {
            if (!this.sharedQuiz || !this.sharedQuiz.quizData || !this.sharedQuiz.quizData.results) {
                alert('Quiz data is invalid. Unable to calculate result.');
                this.sharedQuizMode = 'start';
                return;
            }
            
            // Calculate the total points for each result type
            const resultPoints = Array(this.sharedQuiz.quizData.results.length).fill(0);
            
            this.userAnswers.forEach(answer => {
                if (answer && Array.isArray(answer.points)) {
                    answer.points.forEach((points, index) => {
                        resultPoints[index] += points;
                    });
                }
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
            
            this.sharedQuizResult = this.sharedQuiz.quizData.results[maxIndex];
            
            // Generate image for the result
            this.generateResultImage();
        },
        
        formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString();
        }
    },
    watch: {
        activeTab() {
            this.applyGalleryFilters();
        }
    }
}).mount('#app');