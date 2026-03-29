// ACT Matrix Application - OpenAI Integration Module
(function() {
    'use strict';
    
    /* global React */
    const { useState, useEffect } = React;
    const e = React.createElement;

    const normalizeMatrixItems = (items = []) => (
        items
            .map(item => (typeof item === 'string' ? item : item?.text))
            .filter(Boolean)
    );

    const getMatrixDataFromSession = (session) => {
        const matrixData = session?.matrixData || {};
        return {
            important: normalizeMatrixItems(session?.important ?? matrixData.q4 ?? []),
            thoughtsFeelings: normalizeMatrixItems(session?.thoughtsFeelings ?? matrixData.q3 ?? []),
            toward: normalizeMatrixItems(session?.toward ?? matrixData.q2 ?? []),
            away: normalizeMatrixItems(session?.away ?? matrixData.q1 ?? [])
        };
    };

    const getLatestMatrixData = () => {
        const sessions = window.SessionManager?.getAllSessions?.() || [];
        const latestSession = sessions[sessions.length - 1];
        if (latestSession) {
            return getMatrixDataFromSession(latestSession);
        }

        const matrixItems = window.MatrixManager?.getMatrixItems?.() || { q1: [], q2: [], q3: [], q4: [] };
        return {
            important: normalizeMatrixItems(matrixItems.q4),
            thoughtsFeelings: normalizeMatrixItems(matrixItems.q3),
            toward: normalizeMatrixItems(matrixItems.q2),
            away: normalizeMatrixItems(matrixItems.q1)
        };
    };
    
    // ============================================================================
    // OpenAI Manager - API Integration
    // ============================================================================
    window.OpenAIManager = {
        // API Configuration
        API_ENDPOINT: 'https://api.openai.com/v1/chat/completions',
        
        // Get API key
        getAPIKey() {
            return window.StorageManager.loadData('act_openai_key', null);
        },
        
        // Set API key
        setAPIKey(key) {
            return window.StorageManager.saveData('act_openai_key', key);
        },
        
        // Remove API key
        removeAPIKey() {
            return window.StorageManager.removeData('act_openai_key');
        },
        
        // Check if API key is set
        hasAPIKey() {
            return !!this.getAPIKey();
        },
        
        // Get model preference
        getModel() {
            return window.StorageManager.loadData('act_openai_model', 'gpt-3.5-turbo');
        },
        
        // Set model preference
        setModel(model) {
            return window.StorageManager.saveData('act_openai_model', model);
        },
        
        // Get usage statistics
        getUsageStats() {
            return window.StorageManager.loadData('act_openai_usage', {
                totalRequests: 0,
                totalTokens: 0,
                lastUsed: null
            });
        },
        
        // Update usage statistics
        updateUsageStats(tokens) {
            const stats = this.getUsageStats();
            stats.totalRequests += 1;
            stats.totalTokens += tokens || 0;
            stats.lastUsed = new Date().toISOString();
            window.StorageManager.saveData('act_openai_usage', stats);
        },
        
        // Validate API key format
        validateKeyFormat(key) {
            if (!key || typeof key !== 'string') {
                return false;
            }
            // OpenAI keys typically start with 'sk-'
            return key.trim().startsWith('sk-') && key.trim().length > 20;
        },
        
        // Test API key
        async testAPIKey(key) {
            try {
                const response = await fetch(this.API_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${key}`
                    },
                    body: JSON.stringify({
                        model: 'gpt-3.5-turbo',
                        messages: [
                            { role: 'user', content: 'Hello' }
                        ],
                        max_tokens: 5
                    })
                });
                
                if (response.ok) {
                    return { success: true, message: 'API key is valid' };
                } else if (response.status === 401) {
                    return { success: false, message: 'Invalid API key' };
                } else if (response.status === 429) {
                    return { success: false, message: 'Rate limit exceeded. Please try again later.' };
                } else {
                    const error = await response.json();
                    return { success: false, message: error.error?.message || 'API test failed' };
                }
            } catch (error) {
                return { success: false, message: `Network error: ${error.message}` };
            }
        },
        
        // Make API call with retry logic
        async callAPI(messages, options = {}) {
            const apiKey = this.getAPIKey();
            if (!apiKey) {
                throw new Error('OpenAI API key not set. Please configure your API key in settings.');
            }
            
            const model = options.model || this.getModel();
            const maxTokens = options.maxTokens || 500;
            const temperature = options.temperature || 0.7;
            const maxRetries = options.maxRetries || 3;
            
            let lastError = null;
            
            for (let attempt = 0; attempt < maxRetries; attempt++) {
                try {
                    const response = await fetch(this.API_ENDPOINT, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${apiKey}`
                        },
                        body: JSON.stringify({
                            model: model,
                            messages: messages,
                            max_tokens: maxTokens,
                            temperature: temperature
                        })
                    });
                    
                    if (response.ok) {
                        const data = await response.json();
                        
                        // Update usage statistics
                        if (data.usage) {
                            this.updateUsageStats(data.usage.total_tokens);
                        }
                        
                        return {
                            success: true,
                            content: data.choices[0].message.content,
                            usage: data.usage
                        };
                    } else if (response.status === 429) {
                        // Rate limit - exponential backoff
                        const waitTime = Math.pow(2, attempt) * 1000;
                        await new Promise(resolve => setTimeout(resolve, waitTime));
                        lastError = new Error('Rate limit exceeded. Retrying...');
                        continue;
                    } else if (response.status === 401) {
                        throw new Error('Invalid API key. Please check your API key in settings.');
                    } else {
                        const error = await response.json();
                        throw new Error(error.error?.message || 'API request failed');
                    }
                } catch (error) {
                    lastError = error;
                    if (attempt === maxRetries - 1) {
                        throw error;
                    }
                    // Wait before retry
                    await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
                }
            }
            
            throw lastError || new Error('API request failed after retries');
        },
        
        // Generate suggestions for matrix entries
        async generateSuggestions(quadrant, context = '') {
            const prompts = {
                'important': 'Suggest 3-5 important values or life directions that matter to someone. Focus on meaningful life areas like relationships, health, career, personal growth, etc.',
                'thoughts-feelings': 'Suggest 3-5 common difficult thoughts or feelings that people experience, such as anxiety, self-doubt, fear of failure, etc.',
                'toward': 'Suggest 3-5 concrete actions someone could take to move toward their values and what matters to them in life.',
                'away': 'Suggest 3-5 common avoidance behaviors or actions people take to escape difficult thoughts and feelings.'
            };
            
            const systemPrompt = 'You are an ACT (Acceptance and Commitment Therapy) therapist assistant. Provide brief, practical suggestions that are compassionate and non-judgmental.';
            const userPrompt = prompts[quadrant] + (context ? ` Context: ${context}` : '');
            
            try {
                const result = await this.callAPI([
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ], { maxTokens: 300 });
                
                if (result.success) {
                    return {
                        success: true,
                        suggestions: result.content.split('\n').filter(s => s.trim().length > 0)
                    };
                }
                return result;
            } catch (error) {
                return { success: false, message: error.message };
            }
        },
        
        // Generate insights from matrix data
        async generateInsights(matrixData) {
            const systemPrompt = 'You are an ACT therapist providing compassionate insights. Analyze the ACT Matrix data and provide 2-3 brief, actionable insights.';
            
            let userPrompt = 'Based on this ACT Matrix:\n\n';
            userPrompt += `Important to me: ${matrixData.important?.join(', ') || 'Not specified'}\n`;
            userPrompt += `Difficult thoughts/feelings: ${matrixData.thoughtsFeelings?.join(', ') || 'Not specified'}\n`;
            userPrompt += `Toward moves: ${matrixData.toward?.join(', ') || 'Not specified'}\n`;
            userPrompt += `Away moves: ${matrixData.away?.join(', ') || 'Not specified'}\n\n`;
            userPrompt += 'Provide brief insights about patterns, strengths, and opportunities for growth.';
            
            try {
                const result = await this.callAPI([
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ], { maxTokens: 400 });
                
                return result;
            } catch (error) {
                return { success: false, message: error.message };
            }
        },
        
        // Generate guided reflection prompts
        async generateReflectionPrompts(topic) {
            const systemPrompt = 'You are an ACT therapist. Generate 3-4 thoughtful reflection questions to help someone explore their values and behaviors.';
            const userPrompt = `Generate reflection questions about: ${topic}`;
            
            try {
                const result = await this.callAPI([
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ], { maxTokens: 300 });
                
                if (result.success) {
                    return {
                        success: true,
                        prompts: result.content.split('\n').filter(s => s.trim().length > 0)
                    };
                }
                return result;
            } catch (error) {
                return { success: false, message: error.message };
            }
        },
        
        // Values clarification assistance
        async clarifyValues(userInput) {
            const systemPrompt = 'You are an ACT therapist helping someone clarify their values. Be supportive and ask clarifying questions or provide gentle guidance.';
            const userPrompt = `Help me clarify my values: ${userInput}`;
            
            try {
                const result = await this.callAPI([
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ], { maxTokens: 400 });
                
                return result;
            } catch (error) {
                return { success: false, message: error.message };
            }
        }
    };
    
    // ============================================================================
    // OpenAI View Component
    // ============================================================================
    window.OpenAIView = function OpenAIView() {
        const [hasKey, setHasKey] = useState(window.OpenAIManager.hasAPIKey());
        const [apiKey, setApiKey] = useState('');
        const [model, setModel] = useState(window.OpenAIManager.getModel());
        const [isTestingKey, setIsTestingKey] = useState(false);
        const [testResult, setTestResult] = useState(null);
        const [activeFeature, setActiveFeature] = useState('suggestions');
        const [loading, setLoading] = useState(false);
        const [result, setResult] = useState(null);
        const [error, setError] = useState(null);
        const [usageStats, setUsageStats] = useState(window.OpenAIManager.getUsageStats());
        
        // Feature-specific state
        const [selectedQuadrant, setSelectedQuadrant] = useState('important');
        const [contextInput, setContextInput] = useState('');
        const [reflectionTopic, setReflectionTopic] = useState('');
        const [valuesInput, setValuesInput] = useState('');
        
        // Load usage stats on mount
        useEffect(() => {
            setUsageStats(window.OpenAIManager.getUsageStats());
        }, [result]);
        
        // Handle API key save
        const handleSaveKey = async () => {
            if (!apiKey.trim()) {
                setError('Please enter an API key');
                return;
            }
            
            if (!window.OpenAIManager.validateKeyFormat(apiKey)) {
                setError('Invalid API key format. OpenAI keys should start with "sk-"');
                return;
            }
            
            setIsTestingKey(true);
            setTestResult(null);
            setError(null);
            
            const result = await window.OpenAIManager.testAPIKey(apiKey);
            
            if (result.success) {
                window.OpenAIManager.setAPIKey(apiKey);
                setHasKey(true);
                setTestResult({ type: 'success', message: 'API key saved successfully!' });
                setApiKey('');
            } else {
                setTestResult({ type: 'error', message: result.message });
            }
            
            setIsTestingKey(false);
        };
        
        // Handle API key removal
        const handleRemoveKey = () => {
            if (confirm('Are you sure you want to remove your API key?')) {
                window.OpenAIManager.removeAPIKey();
                setHasKey(false);
                setTestResult(null);
            }
        };
        
        // Handle model change
        const handleModelChange = (newModel) => {
            setModel(newModel);
            window.OpenAIManager.setModel(newModel);
        };
        
        // Handle generate suggestions
        const handleGenerateSuggestions = async () => {
            setLoading(true);
            setError(null);
            setResult(null);
            
            try {
                const response = await window.OpenAIManager.generateSuggestions(
                    selectedQuadrant,
                    contextInput
                );
                
                if (response.success) {
                    setResult(response.suggestions);
                } else {
                    setError(response.message);
                }
            } catch (err) {
                setError(err.message);
            }
            
            setLoading(false);
        };
        
        // Handle generate insights
        const handleGenerateInsights = async () => {
            setLoading(true);
            setError(null);
            setResult(null);
            
            try {
                const matrixData = getLatestMatrixData();
                const hasAnyData = Object.values(matrixData).some(items => items.length > 0);
                if (!hasAnyData) {
                    setError('No matrix data found. Add items in the Matrix view first.');
                    setLoading(false);
                    return;
                }

                const response = await window.OpenAIManager.generateInsights(matrixData);
                
                if (response.success) {
                    setResult(response.content);
                } else {
                    setError(response.message);
                }
            } catch (err) {
                setError(err.message);
            }
            
            setLoading(false);
        };
        
        // Handle generate reflection prompts
        const handleGenerateReflection = async () => {
            if (!reflectionTopic.trim()) {
                setError('Please enter a topic for reflection');
                return;
            }
            
            setLoading(true);
            setError(null);
            setResult(null);
            
            try {
                const response = await window.OpenAIManager.generateReflectionPrompts(reflectionTopic);
                
                if (response.success) {
                    setResult(response.prompts);
                } else {
                    setError(response.message);
                }
            } catch (err) {
                setError(err.message);
            }
            
            setLoading(false);
        };
        
        // Handle values clarification
        const handleClarifyValues = async () => {
            if (!valuesInput.trim()) {
                setError('Please enter something about your values');
                return;
            }
            
            setLoading(true);
            setError(null);
            setResult(null);
            
            try {
                const response = await window.OpenAIManager.clarifyValues(valuesInput);
                
                if (response.success) {
                    setResult(response.content);
                } else {
                    setError(response.message);
                }
            } catch (err) {
                setError(err.message);
            }
            
            setLoading(false);
        };
        
        // Render API key setup
        const renderKeySetup = () => {
            return e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h2', { className: 'card-title' }, '🔑 OpenAI API Key Setup'),
                    e('p', { className: 'card-subtitle' }, 
                        'Configure your OpenAI API key to enable AI-assisted features'
                    )
                ),
                e('div', { className: 'card-body' },
                    // Privacy notice
                    e('div', { className: 'alert alert-info', style: { marginBottom: 'var(--spacing-lg)' } },
                        e('strong', null, '🔒 Privacy & Security'),
                        e('p', { style: { marginTop: 'var(--spacing-xs)', marginBottom: 0 } },
                            'Your API key is stored locally in your browser and never sent to any server except OpenAI. All API calls are made directly from your browser to OpenAI.'
                        )
                    ),
                    
                    // API key input
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'OpenAI API Key'),
                        e('input', {
                            type: 'password',
                            className: 'form-input',
                            placeholder: 'sk-...',
                            value: apiKey,
                            onChange: (ev) => setApiKey(ev.target.value),
                            disabled: isTestingKey
                        }),
                        e('p', { className: 'text-sm', style: { marginTop: 'var(--spacing-xs)', color: 'var(--text-secondary)' } },
                            'Get your API key from ',
                            e('a', { 
                                href: 'https://platform.openai.com/api-keys', 
                                target: '_blank',
                                rel: 'noopener noreferrer',
                                style: { color: 'var(--primary-color)' }
                            }, 'OpenAI Platform')
                        )
                    ),
                    
                    // Model selection
                    e('div', { className: 'form-group' },
                        e('label', { className: 'form-label' }, 'Model'),
                        e('select', {
                            className: 'form-select',
                            value: model,
                            onChange: (ev) => handleModelChange(ev.target.value)
                        },
                            e('option', { value: 'gpt-3.5-turbo' }, 'GPT-3.5 Turbo (Faster, Lower Cost)'),
                            e('option', { value: 'gpt-4' }, 'GPT-4 (More Capable, Higher Cost)')
                        )
                    ),
                    
                    // Test result
                    testResult && e('div', { 
                        className: `alert alert-${testResult.type === 'success' ? 'success' : 'error'}`,
                        style: { marginTop: 'var(--spacing-md)' }
                    }, testResult.message),
                    
                    // Action buttons
                    e('div', { className: 'flex gap-4', style: { marginTop: 'var(--spacing-lg)' } },
                        e('button', {
                            className: 'btn btn-primary',
                            onClick: handleSaveKey,
                            disabled: isTestingKey || !apiKey.trim()
                        }, isTestingKey ? 'Testing...' : 'Save & Test Key'),
                        
                        hasKey && e('button', {
                            className: 'btn btn-danger',
                            onClick: handleRemoveKey
                        }, 'Remove Key')
                    )
                )
            );
        };
        
        // Render feature interface
        const renderFeatureInterface = () => {
            return e('div', null,
                // Feature selection
                e('div', { className: 'card' },
                    e('div', { className: 'card-header' },
                        e('h2', { className: 'card-title' }, '🤖 AI Assistant'),
                        e('p', { className: 'card-subtitle' }, 
                            'Get AI-powered suggestions, insights, and guidance for your ACT practice'
                        )
                    ),
                    e('div', { className: 'card-body' },
                        e('div', { className: 'flex gap-2', style: { flexWrap: 'wrap', marginBottom: 'var(--spacing-lg)' } },
                            e('button', {
                                className: `btn ${activeFeature === 'suggestions' ? 'btn-primary' : 'btn-outline'}`,
                                onClick: () => {
                                    setActiveFeature('suggestions');
                                    setResult(null);
                                    setError(null);
                                }
                            }, '💡 Suggestions'),
                            
                            e('button', {
                                className: `btn ${activeFeature === 'insights' ? 'btn-primary' : 'btn-outline'}`,
                                onClick: () => {
                                    setActiveFeature('insights');
                                    setResult(null);
                                    setError(null);
                                }
                            }, '🔍 Insights'),
                            
                            e('button', {
                                className: `btn ${activeFeature === 'reflection' ? 'btn-primary' : 'btn-outline'}`,
                                onClick: () => {
                                    setActiveFeature('reflection');
                                    setResult(null);
                                    setError(null);
                                }
                            }, '🤔 Reflection'),
                            
                            e('button', {
                                className: `btn ${activeFeature === 'values' ? 'btn-primary' : 'btn-outline'}`,
                                onClick: () => {
                                    setActiveFeature('values');
                                    setResult(null);
                                    setError(null);
                                }
                            }, '⭐ Values')
                        ),
                        
                        // Feature-specific content
                        activeFeature === 'suggestions' && renderSuggestionsFeature(),
                        activeFeature === 'insights' && renderInsightsFeature(),
                        activeFeature === 'reflection' && renderReflectionFeature(),
                        activeFeature === 'values' && renderValuesFeature()
                    )
                ),
                
                // Usage statistics
                e('div', { className: 'card' },
                    e('div', { className: 'card-header' },
                        e('h3', { className: 'card-title' }, '📊 Usage Statistics')
                    ),
                    e('div', { className: 'card-body' },
                        e('div', { className: 'flex-between', style: { marginBottom: 'var(--spacing-sm)' } },
                            e('span', null, 'Total Requests:'),
                            e('strong', null, usageStats.totalRequests)
                        ),
                        e('div', { className: 'flex-between', style: { marginBottom: 'var(--spacing-sm)' } },
                            e('span', null, 'Total Tokens:'),
                            e('strong', null, usageStats.totalTokens)
                        ),
                        usageStats.lastUsed && e('div', { className: 'flex-between' },
                            e('span', null, 'Last Used:'),
                            e('strong', null, new Date(usageStats.lastUsed).toLocaleString())
                        )
                    )
                )
            );
        };
        
        // Render suggestions feature
        const renderSuggestionsFeature = () => {
            return e('div', null,
                e('p', { style: { marginBottom: 'var(--spacing-md)' } },
                    'Get AI-generated suggestions for your ACT Matrix entries'
                ),
                
                e('div', { className: 'form-group' },
                    e('label', { className: 'form-label' }, 'Select Quadrant'),
                    e('select', {
                        className: 'form-select',
                        value: selectedQuadrant,
                        onChange: (ev) => setSelectedQuadrant(ev.target.value)
                    },
                        e('option', { value: 'important' }, 'Important to Me (Values)'),
                        e('option', { value: 'thoughts-feelings' }, 'Difficult Thoughts & Feelings'),
                        e('option', { value: 'toward' }, 'Toward Moves (Valued Actions)'),
                        e('option', { value: 'away' }, 'Away Moves (Avoidance)')
                    )
                ),
                
                e('div', { className: 'form-group' },
                    e('label', { className: 'form-label' }, 'Context (Optional)'),
                    e('textarea', {
                        className: 'form-textarea',
                        placeholder: 'Provide any context to help generate more relevant suggestions...',
                        value: contextInput,
                        onChange: (ev) => setContextInput(ev.target.value),
                        rows: 3
                    })
                ),
                
                e('button', {
                    className: 'btn btn-primary',
                    onClick: handleGenerateSuggestions,
                    disabled: loading
                }, loading ? 'Generating...' : '✨ Generate Suggestions'),
                
                renderResult()
            );
        };
        
        // Render insights feature
        const renderInsightsFeature = () => {
            return e('div', null,
                e('p', { style: { marginBottom: 'var(--spacing-md)' } },
                    'Get AI-powered insights and analysis of your ACT Matrix patterns'
                ),
                
                e('div', { className: 'alert alert-info', style: { marginBottom: 'var(--spacing-md)' } },
                    'This feature analyzes your most recent matrix session to provide personalized insights.'
                ),
                
                e('button', {
                    className: 'btn btn-primary',
                    onClick: handleGenerateInsights,
                    disabled: loading
                }, loading ? 'Analyzing...' : '🔍 Generate Insights'),
                
                renderResult()
            );
        };
        
        // Render reflection feature
        const renderReflectionFeature = () => {
            return e('div', null,
                e('p', { style: { marginBottom: 'var(--spacing-md)' } },
                    'Get guided reflection questions to deepen your ACT practice'
                ),
                
                e('div', { className: 'form-group' },
                    e('label', { className: 'form-label' }, 'Reflection Topic'),
                    e('input', {
                        type: 'text',
                        className: 'form-input',
                        placeholder: 'e.g., work-life balance, relationships, personal growth...',
                        value: reflectionTopic,
                        onChange: (ev) => setReflectionTopic(ev.target.value)
                    })
                ),
                
                e('button', {
                    className: 'btn btn-primary',
                    onClick: handleGenerateReflection,
                    disabled: loading || !reflectionTopic.trim()
                }, loading ? 'Generating...' : '🤔 Generate Questions'),
                
                renderResult()
            );
        };
        
        // Render values feature
        const renderValuesFeature = () => {
            return e('div', null,
                e('p', { style: { marginBottom: 'var(--spacing-md)' } },
                    'Get help clarifying and exploring your values'
                ),
                
                e('div', { className: 'form-group' },
                    e('label', { className: 'form-label' }, 'What would you like to explore?'),
                    e('textarea', {
                        className: 'form-textarea',
                        placeholder: 'Share your thoughts about what matters to you, what you value, or what you\'re struggling with...',
                        value: valuesInput,
                        onChange: (ev) => setValuesInput(ev.target.value),
                        rows: 4
                    })
                ),
                
                e('button', {
                    className: 'btn btn-primary',
                    onClick: handleClarifyValues,
                    disabled: loading || !valuesInput.trim()
                }, loading ? 'Processing...' : '⭐ Get Guidance'),
                
                renderResult()
            );
        };
        
        // Render result
        const renderResult = () => {
            if (error) {
                return e('div', { className: 'alert alert-error', style: { marginTop: 'var(--spacing-lg)' } },
                    e('strong', null, 'Error: '),
                    error
                );
            }
            
            if (!result) {
                return null;
            }
            
            return e('div', { 
                className: 'card',
                style: { 
                    marginTop: 'var(--spacing-lg)',
                    backgroundColor: 'var(--bg-secondary)'
                }
            },
                e('div', { className: 'card-header' },
                    e('h4', { className: 'card-title' }, '✨ AI Response')
                ),
                e('div', { className: 'card-body' },
                    Array.isArray(result) 
                        ? e('ul', { style: { paddingLeft: 'var(--spacing-lg)' } },
                            result.map((item, idx) => 
                                e('li', { 
                                    key: idx,
                                    style: { marginBottom: 'var(--spacing-sm)' }
                                }, item)
                            )
                        )
                        : e('p', { style: { whiteSpace: 'pre-wrap' } }, result)
                )
            );
        };
        
        // Main render
        return e('div', { className: 'openai-view' },
            e('div', { className: 'card' },
                e('div', { className: 'card-header' },
                    e('h1', { className: 'card-title' }, '🤖 AI Assistant'),
                    e('p', { className: 'card-subtitle' }, 
                        'Enhance your ACT practice with AI-powered insights and guidance'
                    )
                )
            ),
            
            !hasKey ? renderKeySetup() : renderFeatureInterface()
        );
    };
    
    console.log('OpenAI module loaded');
})();
